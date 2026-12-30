#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { toResult } from "./answer.js";
import { icon } from "./icon.js";
import { answerCustomer, reviewIssues } from "./care.js";
import { whatToDoWithContainer } from "./clario.js";
import { agents, products, regions } from "./sample.js";
import { planContainer, reviewContainer } from "./scout.js";
import { planVisits, reviewPoints, whereToSell } from "./uber.js";

const server = new McpServer(
  {
    name: "clario",
    title: "Clario (preview)",
    version: "0.2.0",
    icons: [{ src: icon, mimeType: "image/png", sizes: ["96x96"] }],
  },
  {
    instructions:
      "A preview of Clario on sample data: an invented importer of kitchen and home goods. Scout covers buying and import, uber covers distribution and field agents (it has nothing to do with rides), and Care covers customer service. For a question that crosses them, start with clario_container_plan. Every answer lists its sources; pass them on. Tell the person the data is a sample. No tool sends, orders or changes anything: plans wait for a person to approve.",
  },
);

/** Every tool only reads, gives the same answer twice, and stays on this machine. */
const annotations = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
} as const;

/** Every answer carries these two. */
const base = {
  sources: z
    .array(z.object({ system: z.string(), record: z.string(), says: z.string() }))
    .min(1)
    .describe("Where the answer comes from."),
  note: z.string(),
};

const product = z.enum(products);
const agent = z.enum(agents.map((a) => a.name));
const region = z.enum(regions);

/* ---- Across Clario ------------------------------------------------ */

server.registerTool(
  "clario_container_plan",
  {
    title: "What to do with the last container",
    description:
      "Joins Scout, uber and Care: which products from the last container are worth pushing, where to place them, which to hold because customers keep complaining, and a plan for the field agents. Start here. A plan only: a person approves it.",
    inputSchema: {},
    outputSchema: {
      container: z.string(),
      verdicts: z.array(
        z.object({
          product,
          margin: z.number().describe("Share of the price left after the landed cost."),
          verdict: z.enum(["push", "hold"]),
          reason: z.string(),
          places: z.array(
            z.object({ point: z.string(), agent, units: z.number(), profit: z.number() }),
          ),
        }),
      ),
      actions: z.array(z.object({ who: z.string(), what: z.string() })),
      needsApproval: z.boolean(),
      ...base,
    },
    annotations,
  },
  () => toResult(whatToDoWithContainer()),
);

/* ---- Scout -------------------------------------------------------- */

server.registerTool(
  "scout_container",
  {
    title: "Scout: the last container",
    description:
      "What each product in the last container really cost once freight and duty are added, and its margin.",
    inputSchema: {},
    outputSchema: {
      container: z.string(),
      daysAgo: z.number(),
      full: z.number().describe("Share of the container used."),
      lines: z.array(
        z.object({
          product,
          units: z.number(),
          goods: z.number(),
          freight: z.number(),
          duty: z.number(),
          landed: z.number().describe("Shekels a unit, everything included."),
          price: z.number().describe("What a shop pays."),
          profit: z.number(),
          margin: z.number(),
        }),
      ),
      ...base,
    },
    annotations,
  },
  () => toResult(reviewContainer()),
);

server.registerTool(
  "scout_plan_container",
  {
    title: "Scout: plan the next container",
    description:
      "What to put in the next container, by what runs out first, how full it gets and when to order. Leaves out products with a recurring fault. Nothing is ordered.",
    inputSchema: {
      size: z.enum(["20ft", "40ft"]).optional().describe("20ft by default."),
    },
    outputSchema: {
      size: z.enum(["20ft", "40ft"]),
      full: z.number(),
      freightPerCubicMetre: z.number(),
      orderWithin: z.number().describe("Days left to place the order."),
      lines: z.array(
        z.object({ product, daysLeft: z.number(), units: z.number(), cubicMetres: z.number() }),
      ),
      left: z.array(z.object({ product, reason: z.string() })),
      needsApproval: z.boolean(),
      ...base,
    },
    annotations,
  },
  (input) => toResult(planContainer(input)),
);

/* ---- uber --------------------------------------------------------- */

server.registerTool(
  "uber_points_of_sale",
  {
    title: "uber: points of sale",
    description:
      "The real profit of each point of sale after the goods and the cost of serving it, and which are at risk of leaving because their orders stopped.",
    inputSchema: {
      region: region.optional().describe("Only this region."),
      atRisk: z.boolean().optional().describe("Only points at risk of leaving."),
    },
    outputSchema: {
      points: z.array(
        z.object({
          name: z.string(),
          region,
          kind: z.string(),
          sales: z.number(),
          profit: z.number().describe("Shekels a month, after goods and service."),
          lastOrder: z.number().describe("Days ago."),
          usualGap: z.number().describe("Days between orders."),
          atRisk: z.boolean(),
        }),
      ),
      ...base,
    },
    annotations,
  },
  (input) => toResult(reviewPoints(input)),
);

server.registerTool(
  "uber_where_to_sell",
  {
    title: "uber: where to sell a product",
    description:
      "Points of sale that do not carry a product yet, with the units and profit that similar points suggest. No similar point, no suggestion.",
    inputSchema: { product: product.describe("The product to place.") },
    outputSchema: {
      product,
      places: z.array(
        z.object({
          point: z.string(),
          region,
          agent,
          units: z.number(),
          profit: z.number(),
          basedOn: z.array(z.string()),
        }),
      ),
      hold: z.boolean().describe("True when a recurring fault should be fixed first."),
      ...base,
    },
    annotations,
  },
  (input) => toResult(whereToSell(input)),
);

server.registerTool(
  "uber_plan_visits",
  {
    title: "uber: plan the visits",
    description:
      "A route for each field agent, with one action at every stop: win back a point that went quiet, offer a product, or review the terms. A suggestion: nobody is notified.",
    inputSchema: {
      agent: agent.optional().describe("Only this agent."),
      product: product.optional().describe("The product to offer. The enamel pot by default."),
    },
    outputSchema: {
      plans: z.array(
        z.object({
          agent,
          region,
          stops: z.array(z.object({ point: z.string(), action: z.string(), reason: z.string() })),
        }),
      ),
      needsApproval: z.boolean(),
      ...base,
    },
    annotations,
  },
  (input) => toResult(planVisits(input)),
);

/* ---- Care --------------------------------------------------------- */

server.registerTool(
  "care_recurring_issues",
  {
    title: "Care: recurring issues",
    description:
      "What customers complain about by product, what is growing, and the container most of it traces to.",
    inputSchema: { product: product.optional().describe("Only this product.") },
    outputSchema: {
      issues: z.array(
        z.object({
          product,
          problem: z.string(),
          tickets: z.number().describe("In the last four weeks."),
          before: z.number().describe("In the four weeks before."),
          weeks: z.array(z.number()).describe("Tickets a week, oldest first."),
          container: z.string(),
          recurring: z.boolean(),
        }),
      ),
      ...base,
    },
    annotations,
  },
  (input) => toResult(reviewIssues(input)),
);

server.registerTool(
  "care_answer_customer",
  {
    title: "Care: answer a customer",
    description:
      "Drafts a reply to a customer's message from their order and the policy. Faults, refunds and anything without a record go to a person, with what is already known. The sample has orders 4790, 4821 and 4833. Nothing is sent.",
    inputSchema: {
      message: z.string().min(2).max(1000).describe("The customer's message, in English."),
    },
    outputSchema: {
      outcome: z.enum(["answer", "ask", "person"]),
      reply: z.string().describe("The drafted reply."),
      reason: z.string(),
      ...base,
    },
    annotations,
  },
  (input) => toResult(answerCustomer(input)),
);

server.registerPrompt(
  "last_container",
  {
    title: "The last container",
    description: "One question across Scout, uber and Care, ending in a plan to approve.",
  },
  () => ({
    messages: [
      {
        role: "user",
        content: {
          type: "text",
          text: "Which products from the last container have high profit potential, where should we place them, and do customers keep complaining about any of them? End with a plan for the field agents that I can approve, and name your sources.",
        },
      },
    ],
  }),
);

await server.connect(new StdioServerTransport());
