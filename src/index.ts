#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { toResult } from "./answer.js";
import { icon } from "./icon.js";
import { people, products, regions } from "./sample.js";
import {
  answerCustomer,
  compareSuppliers,
  findCustomers,
  listStores,
  morningBrief,
  planVisits,
} from "./tools.js";

const server = new McpServer(
  {
    name: "clario",
    title: "Clario (preview)",
    version: "0.1.0",
    icons: [{ src: icon, mimeType: "image/png", sizes: ["96x96"] }],
  },
  {
    instructions:
      "A preview of Clario on sample data: an invented outdoor retailer with stores, suppliers and customers. Start with morning_brief. Every answer lists its sources; pass them on. Tell the person the data is a sample. No tool sends, orders or changes anything.",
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

server.registerTool(
  "morning_brief",
  {
    title: "Morning brief",
    description:
      "What needs a decision this morning across stores, stock and customers, in order of urgency. Start here.",
    inputSchema: {},
    outputSchema: {
      items: z.array(
        z.object({
          title: z.string(),
          reason: z.string(),
          next: z.string().describe("The tool that goes deeper."),
        }),
      ),
      ...base,
    },
    annotations,
  },
  () => toResult(morningBrief()),
);

server.registerTool(
  "list_stores",
  {
    title: "Stores",
    description:
      "Every store with its sales against the average and the days since anyone visited, the most urgent first.",
    inputSchema: {
      region: z.enum(regions).optional().describe("Only this region."),
      attention: z.boolean().optional().describe("Only stores that need attention."),
    },
    outputSchema: {
      stores: z.array(
        z.object({
          name: z.string(),
          region: z.enum(regions),
          sales: z.number().describe("Against the average store, which is 1."),
          daysSinceVisit: z.number(),
          needsAttention: z.boolean(),
        }),
      ),
      ...base,
    },
    annotations,
  },
  (input) => toResult(listStores(input)),
);

server.registerTool(
  "plan_visits",
  {
    title: "Plan today's visits",
    description:
      "Today's route for each person in the field, with the reason for the first stop. A suggestion: nobody is notified.",
    inputSchema: {
      person: z.enum(people.map((p) => p.name)).optional().describe("Only this person's route."),
    },
    outputSchema: {
      plans: z.array(
        z.object({
          person: z.string(),
          region: z.enum(regions),
          stops: z.array(z.object({ store: z.string(), reason: z.string() })),
        }),
      ),
      ...base,
    },
    annotations,
  },
  (input) => toResult(planVisits(input)),
);

server.registerTool(
  "answer_customer",
  {
    title: "Answer a customer",
    description:
      "Drafts a reply to a customer's message from orders, stock and policy. Refunds, damage and anything it has no record of go to a person. The sample knows tents and orders 4790, 4821 and 4833. Nothing is sent.",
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

server.registerTool(
  "compare_suppliers",
  {
    title: "Compare suppliers",
    description:
      "What a lantern really costs from each supplier once freight and duty are added. The best offer changes with the quantity. Nothing is ordered.",
    inputSchema: {
      quantity: z.number().int().min(100).max(100_000).optional().describe("Units. 2,400 by default."),
    },
    outputSchema: {
      quantity: z.number(),
      best: z.string(),
      offers: z.array(
        z.object({
          supplier: z.string(),
          quote: z.number(),
          freight: z.number(),
          duty: z.number(),
          landed: z.number().describe("Shekels a unit, everything included."),
          days: z.number(),
        }),
      ),
      needsApproval: z.boolean(),
      ...base,
    },
    annotations,
  },
  (input) => toResult(compareSuppliers(input)),
);

server.registerTool(
  "find_customers",
  {
    title: "Find customers",
    description:
      "How many customers who own one product are ready for another, and how the list was narrowed. Counts only, no names. Nobody is contacted.",
    inputSchema: {
      owns: z.enum(products).describe("What they already own."),
      offer: z.enum(products).describe("What to offer them."),
    },
    outputSchema: {
      owns: z.enum(products),
      offer: z.enum(products),
      ready: z.number(),
      steps: z.array(z.object({ step: z.string(), people: z.number() })),
      ...base,
    },
    annotations,
  },
  (input) => toResult(findCustomers(input)),
);

server.registerPrompt(
  "start_the_day",
  {
    title: "Start the day",
    description: "The morning brief, then the first decision worked through.",
  },
  () => ({
    messages: [
      {
        role: "user",
        content: {
          type: "text",
          text: "Give me the morning brief. Then take the most urgent item, go deeper with the tool it points to, and end with the one decision you need from me. Name your sources.",
        },
      },
    ],
  }),
);

await server.connect(new StdioServerTransport());
