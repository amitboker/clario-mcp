import {
  count,
  percent,
  shekels,
  table,
  type Answer,
  type Source,
  type Sources,
} from "./answer.js";
import {
  audiences,
  customers,
  dutyRate,
  lantern,
  orders,
  people,
  policy,
  stores,
  suppliers,
  tentStock,
  type Product,
  type Region,
  type Store,
} from "./sample.js";

/* ---- Stores ------------------------------------------------------- */

/** Below this share of the average store, something is wrong. */
const WEAK = 0.8;
const OVERDUE_DAYS = 30;

const needsAttention = (s: Store) => s.sales < WEAK || s.daysSinceVisit > OVERDUE_DAYS;

/** Weak sales weigh most; a long gap between visits can still tip it. */
const urgency = (s: Store) => (1 - s.sales) * 100 + s.daysSinceVisit;

const why = (s: Store) =>
  s.sales < WEAK
    ? `sells ${percent(s.sales)} of the average store`
    : s.daysSinceVisit > OVERDUE_DAYS
      ? `no visit for ${s.daysSinceVisit} days`
      : "regular visit";

const storeSource = (s: Store): Source => ({
  system: "Sales",
  record: s.name,
  says: `${percent(s.sales)} of average, last visit ${s.daysSinceVisit} days ago`,
});

export function listStores(input: { region?: Region | undefined; attention?: boolean | undefined }) {
  const found = stores
    .filter((s) => !input.region || s.region === input.region)
    .filter((s) => !input.attention || needsAttention(s))
    .toSorted((a, b) => urgency(b) - urgency(a));
  return {
    text: `${found.length} of ${stores.length} stores, the most urgent first.\n\n${table(
      ["Store", "Region", "Sales vs average", "Last visit"],
      found.map((s) => [s.name, s.region, percent(s.sales), `${s.daysSinceVisit} days ago`]),
    )}`,
    data: {
      stores: found.map((s) => ({
        name: s.name,
        region: s.region,
        sales: s.sales,
        daysSinceVisit: s.daysSinceVisit,
        needsAttention: needsAttention(s),
      })),
    },
    sources: [
      { system: "Sales", record: "all stores", says: `${stores.length} stores, against their average` },
      { system: "Visits", record: "field log", says: "days since the last visit to each" },
    ],
  } satisfies Answer<Record<string, unknown>>;
}

const STOPS = 4;

/** Kilometres, near enough for a country this size. */
const distance = (a: Store, b: Store) =>
  Math.hypot((a.at[0] - b.at[0]) * 94.6, (a.at[1] - b.at[1]) * 110.9);

/** The most urgent stores, starting with the first and driving to the nearest next. */
function routeFor(region: Region) {
  const [first, ...rest] = stores
    .filter((s) => s.region === region)
    .toSorted((a, b) => urgency(b) - urgency(a))
    .slice(0, STOPS);
  const route = [first!];
  while (rest.length) {
    const here = route.at(-1)!;
    rest.sort((a, b) => distance(here, a) - distance(here, b));
    route.push(rest.shift()!);
  }
  return route;
}

export function planVisits(input: { person?: (typeof people)[number]["name"] | undefined }) {
  const plans = people
    .filter((p) => !input.person || p.name === input.person)
    .map((p) => ({ person: p.name, region: p.region, route: routeFor(p.region) }));
  const first = plans.map((p) => p.route[0]!);
  return {
    text: plans
      .map(({ person, route }) => {
        const [start] = route as [Store];
        return `**${person}** starts in ${start.name}: ${why(start)}.\n${route.map((s) => s.name).join(" → ")}`;
      })
      .join("\n\n"),
    data: {
      plans: plans.map((p) => ({
        person: p.person,
        region: p.region,
        stops: p.route.map((s) => ({ store: s.name, reason: why(s) })),
      })),
    },
    sources: first.map(storeSource) as unknown as Sources,
  } satisfies Answer<Record<string, unknown>>;
}

/* ---- Suppliers ---------------------------------------------------- */

const cents = (n: number) => Math.round(n * 100) / 100;

function landed(quantity: number) {
  return suppliers
    .map((s) => {
      const freight = s.freight / quantity;
      const duty = (s.unit + freight) * dutyRate;
      return {
        supplier: s.name,
        quote: s.unit,
        freight: cents(freight),
        duty: cents(duty),
        landed: cents(s.unit + freight + duty),
        days: s.days,
      };
    })
    .toSorted((a, b) => a.landed - b.landed);
}

export function compareSuppliers(input: { quantity?: number | undefined }) {
  const quantity = input.quantity ?? lantern.usualOrder;
  const offers = landed(quantity);
  const best = offers[0]!;
  const cheapest = offers.toSorted((a, b) => a.quote - b.quote)[0]!;
  const lesson =
    best === cheapest
      ? `It also has the lowest quote.`
      : `${cheapest.supplier} quotes less, ${shekels(cheapest.quote)}, but lands at ${shekels(cheapest.landed)} after freight and duty.`;
  return {
    text: `**${best.supplier}** is the best offer for ${count(quantity)} lanterns: ${shekels(best.landed)} each, landed, in ${best.days} days. ${lesson}\n\n${table(
      ["Supplier", "Quote", "Freight", "Duty", "Landed", "Days"],
      offers.map((o) => [
        o.supplier,
        shekels(o.quote),
        shekels(o.freight),
        shekels(o.duty),
        shekels(o.landed),
        `${o.days}`,
      ]),
    )}\n\nWaiting for a person to approve.`,
    data: { quantity, best: best.supplier, offers, needsApproval: true },
    sources: [
      { system: "Quotes", record: best.supplier, says: `${shekels(best.quote)} a unit, ${best.days} days` },
      {
        system: "Freight",
        record: best.supplier,
        says: `₪${count(suppliers.find((s) => s.name === best.supplier)!.freight)} a shipment`,
      },
      { system: "Customs", record: "lanterns", says: `${percent(dutyRate)} on goods and freight` },
    ],
  } satisfies Answer<Record<string, unknown>>;
}

/* ---- Customers ---------------------------------------------------- */

type Outcome = "answer" | "ask" | "person";

function reply(outcome: Outcome, text: string, reason: string, source: Source) {
  const lead = {
    answer: "Clario can answer this.",
    ask: "Clario needs one more detail.",
    person: "This one goes to a person.",
  }[outcome];
  return {
    text: `${lead} ${reason}\n\n> ${text}`,
    data: { outcome, reply: text, reason },
    sources: [source],
  } satisfies Answer<Record<string, unknown>>;
}

export function answerCustomer({ message }: { message: string }) {
  const says = (pattern: RegExp) => pattern.test(message);

  /* First, whatever is not a machine's to decide. */
  if (says(/refund|money back|torn|broken|damaged|faulty|complain/i))
    return reply(
      "person",
      "I'm sorry about that. Someone from our team will call you today.",
      "Refunds and damage are not decided automatically.",
      { system: "Policy", record: policy.damage.section, says: policy.damage.says },
    );

  const number = message.match(/\b\d{4}\b/)?.[0];
  if (number) {
    const order = orders[number];
    return order
      ? reply("answer", order.reply, `Order ${number} was found.`, {
          system: "Orders",
          record: number,
          says: order.status,
        })
      : reply("ask", "I can't find that order. Could you check the number?", "There is no such order.", {
          system: "Orders",
          record: number,
          says: "Not found",
        });
  }
  if (says(/\b(order|delivery|package|parcel)\b/i))
    return reply("ask", "Happy to check. What is your order number?", "The order number is missing.", {
      system: "Orders",
      record: "lookup",
      says: "Needs an order number",
    });

  if (says(/\breturn/i))
    return reply(
      "answer",
      "Yes, you can return unused items within 30 days.",
      "The returns policy covers it.",
      { system: "Policy", record: policy.returns.section, says: policy.returns.says },
    );

  if (says(/\btents?\b/i) && says(/stock|available|have|buy/i)) {
    const asked = Object.keys(tentStock).find((s) => message.toLowerCase().includes(s.toLowerCase()));
    const inStock = Object.entries(tentStock).filter(([s, n]) => n > 0 && s !== asked);
    const here = asked ? tentStock[asked]! : 0;
    const elsewhere = inStock.map(([s, n]) => `${n} in ${s}`).join(" and ");
    return reply(
      "answer",
      here > 0
        ? `Yes, we have ${here} in ${asked}.`
        : asked
          ? `Not in ${asked} right now, but we have ${elsewhere}.`
          : `Yes, we have ${elsewhere}.`,
      "Stock was checked in every store that carries it.",
      {
        system: "Stock",
        record: "tent",
        says: Object.entries(tentStock).map(([s, n]) => `${s} ${n}`).join(", "),
      },
    );
  }

  return reply(
    "person",
    "Thanks for writing. Someone from our team will get back to you.",
    "Nothing on record answers it, and Clario does not guess.",
    { system: "Policy", record: "all sections", says: "No match" },
  );
}

const plural = (p: Product) => `${p}s`;

export function findCustomers({ owns, offer }: { owns: Product; offer: Product }) {
  const found = audiences.find((a) => a.owns === owns && a.offer === offer);
  if (!found) {
    const known = audiences.map((a) => `${plural(a.owns)} → ${plural(a.offer)}`).join(", ");
    return {
      text: `The sample has no audience for people who own ${plural(owns)} and might want ${plural(offer)}. It has: ${known}.`,
      data: { owns, offer, ready: 0, steps: [] },
      sources: [{ system: "Customers", record: "audiences", says: `${audiences.length} on file` }],
    } satisfies Answer<Record<string, unknown>>;
  }
  const steps = [
    { step: "All customers", people: customers },
    { step: `Own a ${owns}`, people: found.owners },
    { step: "Bought or visited this season", people: found.recentlyActive },
    { step: `No ${offer} yet, and a good match`, people: found.ready },
  ];
  return {
    text: `**${count(found.ready)} people** are worth offering a ${offer}.\n\n${table(
      ["Step", "People"],
      steps.map((s) => [s.step, count(s.people)]),
    )}\n\nNobody has been contacted.`,
    data: { owns, offer, ready: found.ready, steps },
    sources: [
      { system: "Customers", record: "purchases", says: `${count(found.owners)} own a ${owns}` },
      { system: "Customers", record: "activity", says: `${count(found.recentlyActive)} active this season` },
    ],
  } satisfies Answer<Record<string, unknown>>;
}

/* ---- The morning -------------------------------------------------- */

/** Everything the other tools would raise on their own, in order of urgency. */
export function morningBrief() {
  const weak = stores.filter((s) => s.sales < WEAK).toSorted((a, b) => a.sales - b.sales);
  const best = landed(lantern.usualOrder)[0]!;
  const daysLeft = Math.floor(lantern.inStock / lantern.soldPerDay);
  const audience = audiences.toSorted((a, b) => b.ready - a.ready)[0]!;

  const items = [
    ...weak.map((s) => ({
      title: `Visit ${s.name} today`,
      reason: `It ${why(s)}.`,
      next: "plan_visits",
    })),
    {
      title: `Order ${count(lantern.usualOrder)} lanterns within ${daysLeft - best.days} days`,
      reason: `Stock lasts ${daysLeft} days and the best offer takes ${best.days}.`,
      next: "compare_suppliers",
    },
    {
      title: `Offer ${audience.ready} people a ${audience.offer}`,
      reason: `They own a ${audience.owns} and were active this season.`,
      next: "find_customers",
    },
  ];
  return {
    text: `${items.length} things need a decision this morning.\n\n${items
      .map((i, n) => `${n + 1}. **${i.title}.** ${i.reason}`)
      .join("\n")}`,
    data: { items },
    sources: [
      ...weak.map(storeSource),
      {
        system: "Stock",
        record: "lantern",
        says: `${count(lantern.inStock)} left, ${lantern.soldPerDay} sold a day`,
      },
      { system: "Quotes", record: best.supplier, says: `${best.days} days to arrive` },
      {
        system: "Customers",
        record: "audiences",
        says: `${audience.ready} own a ${audience.owns} but no ${audience.offer}`,
      },
    ] as unknown as Sources,
  } satisfies Answer<Record<string, unknown>>;
}

