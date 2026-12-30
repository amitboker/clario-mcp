/* Care: customer service. */
import { table, type Answer, type Source, type Sources } from "./answer.js";
import { issues, orders, policy, type Product } from "./sample.js";

const sum = (weeks: readonly number[]) => weeks.reduce((a, b) => a + b, 0);

const history = issues.map(({ weeks, ...issue }) => ({
  ...issue,
  weeks,
  before: sum(weeks.slice(0, 4)),
  tickets: sum(weeks.slice(4)),
}));

/** Many tickets, and at least twice as many as the month before. */
const isRecurring = (i: (typeof history)[number]) => i.tickets >= 10 && i.tickets >= i.before * 2;
export const recurring = () => history.filter(isRecurring);
export const issuesOf = (product: Product) => history.filter((i) => i.product === product);

export function reviewIssues(input: { product?: Product | undefined }) {
  const found = history
    .filter((i) => !input.product || i.product === input.product)
    .toSorted((a, b) => b.tickets - a.tickets);
  if (!found.length)
    return {
      text: `No tickets about the ${input.product} in the last eight weeks.`,
      data: { issues: [] },
      sources: [{ system: "Care", record: `${input.product}`, says: "no tickets" }],
    } satisfies Answer<Record<string, unknown>>;
  const growing = found.filter(isRecurring);
  return {
    text: `${
      growing.length
        ? growing
            .map(
              (i) =>
                `**${i.problem}** (${i.product}): ${i.tickets} tickets in four weeks, up from ${i.before}. Most trace to container ${i.from}.`,
            )
            .join("\n")
        : "Nothing is growing."
    }\n\n${table(
      ["Product", "Problem", "Last 4 weeks", "4 weeks before", "Recurring"],
      found.map((i) => [i.product, i.problem, `${i.tickets}`, `${i.before}`, isRecurring(i) ? "Yes" : "No"]),
    )}`,
    data: {
      issues: found.map((i) => ({
        product: i.product,
        problem: i.problem,
        tickets: i.tickets,
        before: i.before,
        weeks: [...i.weeks],
        container: i.from,
        recurring: isRecurring(i),
      })),
    },
    sources: found.map((i) => ({
      system: "Care",
      record: i.product,
      says: `${i.tickets + i.before} tickets in eight weeks`,
    })) as unknown as Sources,
  } satisfies Answer<Record<string, unknown>>;
}

type Outcome = "answer" | "ask" | "person";

function reply(outcome: Outcome, text: string, reason: string, ...sources: [Source, ...Source[]]) {
  const lead = {
    answer: "Care can answer this.",
    ask: "Care needs one more detail.",
    person: "This one goes to a person.",
  }[outcome];
  return {
    text: `${lead} ${reason}\n\n> ${text}`,
    data: { outcome, reply: text, reason },
    sources,
  } satisfies Answer<Record<string, unknown>>;
}

export function answerCustomer({ message }: { message: string }) {
  const says = (pattern: RegExp) => pattern.test(message);
  const number = message.match(/\b\d{4}\b/)?.[0];
  const order = number ? orders[number] : undefined;
  const orderSource: Source[] =
    number && order ? [{ system: "Care", record: `Order ${number}`, says: `${order.product}, ${order.status.toLowerCase()}` }] : [];

  /* First, whatever is not a machine's to decide. */
  if (says(/refund|money back|leak|torn|broken?|chipped|damaged|faulty|complain/i)) {
    const known = recurring().find(
      (i) => i.product === order?.product || message.toLowerCase().includes(i.product.split(" ").at(-1)!),
    );
    return reply(
      "person",
      "I'm sorry about that. Someone from our team will call you today.",
      known
        ? `Faults and refunds are not decided automatically. ${known.tickets} tickets this month say the same about the ${known.product}.`
        : "Faults and refunds are not decided automatically.",
      { system: "Care", record: policy.damage.section, says: policy.damage.says },
      ...orderSource,
      ...(known ? [{ system: "Care", record: known.product, says: `${known.problem}, ${known.tickets} tickets` }] : []),
    );
  }
  if (number)
    return order
      ? reply("answer", order.reply, `Order ${number} was found.`, orderSource[0]!)
      : reply("ask", "I can't find that order. Could you check the number?", "There is no such order.", {
          system: "Care",
          record: `Order ${number}`,
          says: "not found",
        });
  if (says(/\b(order|delivery|package|parcel)\b/i))
    return reply("ask", "Happy to check. What is your order number?", "The order number is missing.", {
      system: "Care",
      record: "orders",
      says: "needs an order number",
    });
  if (says(/\breturn/i))
    return reply(
      "answer",
      "Yes, you can return unused items within 30 days.",
      "The returns policy covers it.",
      { system: "Care", record: policy.returns.section, says: policy.returns.says },
    );
  return reply(
    "person",
    "Thanks for writing. Someone from our team will get back to you.",
    "Nothing on record answers it, and Care does not guess.",
    { system: "Care", record: "policy", says: "no match" },
  );
}
