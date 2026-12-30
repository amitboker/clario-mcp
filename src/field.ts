/* Field: distribution and the field. */
import { count, percent, shekels, table, type Answer, type Source, type Sources } from "./answer.js";
import { recurring } from "./care.js";
import {
  agents,
  points,
  type Agent,
  type Point,
  type Product,
  type Region,
} from "./sample.js";
import { landed } from "./scout.js";

const profit = (p: Point) => Math.round(p.sales * p.margin - p.toServe);

/** Quiet for twice as long as usual. */
const atRisk = (p: Point) => p.lastOrder > p.usualGap * 2;
/** Below this many shekels a month, a point hardly pays for its visits. */
const THIN = 1_000;

const silence = (p: Point) => `${p.lastOrder} days without an order, usually ${p.usualGap}`;
const source = (p: Point): Source => ({
  system: "Field",
  record: p.name,
  says: atRisk(p) ? silence(p) : `₪${count(profit(p))} profit a month`,
});

export function reviewPoints(input: { region?: Region | undefined; atRisk?: boolean | undefined }) {
  const found = points
    .filter((p) => !input.region || p.region === input.region)
    .filter((p) => !input.atRisk || atRisk(p))
    .toSorted((a, b) => profit(b) - profit(a));
  const quiet = found.filter(atRisk);
  return {
    text: `${found.length} of ${points.length} points of sale, by profit after the goods and the cost of serving each.${
      quiet.length
        ? ` At risk of leaving: ${quiet.map((p) => `**${p.name}** (${silence(p)})`).join(", ")}.`
        : ""
    }\n\n${table(
      ["Point of sale", "Region", "Sales a month", "Profit a month", "Last order"],
      found.map((p) => [
        p.name,
        p.region,
        `₪${count(p.sales)}`,
        `₪${count(profit(p))}`,
        `${p.lastOrder} days ago${atRisk(p) ? ", at risk" : ""}`,
      ]),
    )}`,
    data: {
      points: found.map((p) => ({
        name: p.name,
        region: p.region,
        kind: p.kind,
        sales: p.sales,
        profit: profit(p),
        lastOrder: p.lastOrder,
        usualGap: p.usualGap,
        atRisk: atRisk(p),
      })),
    },
    sources: [
      { system: "Field", record: "points of sale", says: "sales, margin and cost to serve, by month" },
      { system: "Field", record: "orders", says: "days since the last, against the usual gap" },
    ],
  } satisfies Answer<Record<string, unknown>>;
}

/**
 * Points that do not sell a product yet, and the profit that similar
 * ones suggest. With no similar point to learn from, there is no suggestion.
 */
export function opportunities(product: Product) {
  const unitProfit = landed(product).profit;
  return points
    .filter((p) => !p.buys[product] && !atRisk(p))
    .flatMap((p) => {
      const similar = points.filter((o) => o.kind === p.kind && o.buys[product]);
      if (!similar.length) return [];
      const units = similar.reduce((n, o) => n + o.buys[product]!, 0);
      const expected = Math.round((units / similar.reduce((n, o) => n + o.sales, 0)) * p.sales);
      return [
        {
          point: p.name,
          region: p.region,
          agent: agents.find((a) => a.region === p.region)!.name,
          units: expected,
          profit: Math.round(expected * unitProfit),
          basedOn: similar.map((o) => o.name),
        },
      ];
    })
    .toSorted((a, b) => b.profit - a.profit);
}

export function whereToSell({ product }: { product: Product }) {
  const found = opportunities(product);
  const top = found[0];
  const issue = recurring().find((i) => i.product === product);
  if (!top)
    return {
      text: `No suggestion for the ${product}. Every point that could sell it already does, is at risk of leaving, or has no similar point to learn from.`,
      data: { product, places: [], hold: Boolean(issue) },
      sources: [{ system: "Field", record: product, says: "no comparable point of sale" }],
    } satisfies Answer<Record<string, unknown>>;
  return {
    text: `${
      issue ? `**Wait before placing the ${product}.** ${issue.problem}: ${issue.tickets} tickets in four weeks.\n\n` : ""
    }**${top.point}** first: about ${top.units} a month, for ₪${count(top.profit)} of profit.\n\n${table(
      ["Point of sale", "Agent", "Units a month", "Profit a month", "Judging by"],
      found.map((f) => [f.point, f.agent, `${f.units}`, `₪${count(f.profit)}`, f.basedOn.join(", ")]),
    )}\n\nAn estimate from similar points, not a promise.`,
    data: { product, places: found, hold: Boolean(issue) },
    sources: [
      { system: "Field", record: top.basedOn.join(", "), says: `similar points that sell the ${product}` },
      {
        system: "Scout",
        record: product,
        says: `${shekels(landed(product).profit)} of profit on a unit, ${percent(landed(product).margin)}`,
      },
      ...(issue ? [{ system: "Care", record: product, says: `${issue.problem}, ${issue.tickets} tickets` }] : []),
    ],
  } satisfies Answer<Record<string, unknown>>;
}

/** Kilometres, near enough for a country this size. */
const distance = (a: Point, b: Point) =>
  Math.hypot((a.at[0] - b.at[0]) * 94.6, (a.at[1] - b.at[1]) * 110.9);

/**
 * Only points with a reason to go: win back, then offer, then fix the terms.
 * A product with a recurring fault is not offered.
 */
function stopsFor(region: Region, product: Product) {
  const held = recurring().some((i) => i.product === product);
  const offers = held ? [] : opportunities(product);
  const stops = points
    .filter((p) => p.region === region)
    .flatMap((p) => {
      const offer = offers.find((o) => o.point === p.name);
      if (atRisk(p)) return [{ p, action: "Win back", reason: silence(p), weight: 1e6 + profit(p) }];
      if (offer)
        return [{ p, action: `Offer the ${product}`, reason: `about ${offer.units} a month`, weight: offer.profit }];
      if (profit(p) < THIN)
        return [{ p, action: "Review the terms", reason: `only ₪${count(profit(p))} of profit a month`, weight: 0 }];
      return [];
    })
    .toSorted((a, b) => b.weight - a.weight);
  const route = stops.splice(0, 1);
  while (stops.length) {
    const here = route.at(-1)!.p;
    stops.sort((a, b) => distance(here, a.p) - distance(here, b.p));
    route.push(stops.shift()!);
  }
  return route;
}

export function planVisits(input: { agent?: Agent | undefined; product?: Product | undefined }) {
  const product = input.product ?? "enamel pot";
  const plans = agents
    .filter((a) => !input.agent || a.name === input.agent)
    .map((a) => ({ agent: a.name, region: a.region, route: stopsFor(a.region, product) }));
  return {
    text: `${plans
      .map(
        ({ agent, route }) =>
          `**${agent}**\n${route.map(({ p, action, reason }, i) => `${i + 1}. ${p.name}. ${action}: ${reason}.`).join("\n")}`,
      )
      .join("\n\n")}\n\nWaiting for a person to approve. Nobody has been told.`,
    data: {
      plans: plans.map(({ agent, region, route }) => ({
        agent,
        region,
        stops: route.map(({ p, action, reason }) => ({ point: p.name, action, reason })),
      })),
      needsApproval: true,
    },
    sources: plans.map(({ route }) => source(route[0]!.p)) as unknown as Sources,
  } satisfies Answer<Record<string, unknown>>;
}
