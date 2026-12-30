/* One question that no single capability can answer. */
import { count, percent, type Answer, type Source, type Sources } from "./answer.js";
import { recurring } from "./care.js";
import { arrived, catalogue } from "./sample.js";
import { byMargin } from "./scout.js";
import { opportunities } from "./field.js";

/** From this margin, a product is worth pushing. */
const HIGH = 0.4;
const PLACES = 3;

export function whatToDoWithContainer() {
  const promising = byMargin().filter((l) => l.margin >= HIGH);
  const verdicts = promising.map((line) => {
    const issue = recurring().find((i) => i.product === line.product);
    return {
      product: line.product,
      margin: line.margin,
      verdict: issue ? ("hold" as const) : ("push" as const),
      reason: issue
        ? `${issue.problem}: ${issue.tickets} tickets in four weeks, up from ${issue.before}`
        : "No recurring complaints",
      places: issue
        ? []
        : opportunities(line.product)
            .slice(0, PLACES)
            .map(({ point, agent, units, profit }) => ({ point, agent, units, profit })),
    };
  });

  const actions = verdicts.flatMap(({ product, verdict, places }) =>
    verdict === "hold"
      ? [
          {
            who: "Warehouse",
            what: `Check the ${product}s from ${arrived.id} before any leave. They come from ${catalogue[product].supplier}, like the ones customers returned`,
          },
        ]
      : [...new Set(places.map((p) => p.agent))].map((agent) => ({
          who: agent,
          what: `Offer the ${product} in ${places.filter((p) => p.agent === agent).map((p) => p.point).join(" and ")}`,
        })),
  );

  const paragraph = ({ product, margin, verdict, reason, places }: (typeof verdicts)[number]) =>
    verdict === "hold"
      ? `**Hold the ${product}.** A ${percent(margin)} margin, but ${reason[0]!.toLowerCase()}${reason.slice(1)}.`
      : `**Push the ${product}.** A ${percent(margin)} margin, with no recurring complaints. Best places: ${places
          .map((p) => `${p.point} (about ${p.units} a month, ₪${count(p.profit)})`)
          .join(", ")}.`;

  const sources: Source[] = verdicts.flatMap((v) => [
    { system: "Scout", record: `${arrived.id}, ${v.product}`, says: `${percent(v.margin)} margin after landed cost` },
    ...(v.verdict === "hold"
      ? [{ system: "Care", record: v.product, says: v.reason }]
      : v.places.map((p) => ({ system: "Field", record: p.point, says: `does not sell the ${v.product} yet` }))),
  ]);
  return {
    text: `${verdicts.map(paragraph).join("\n\n")}\n\nThe plan\n${actions
      .map((a, i) => `${i + 1}. ${a.who}: ${a.what[0]!.toLowerCase()}${a.what.slice(1)}.`)
      .join("\n")}\n\nWaiting for a person to approve. Nobody has been told.`,
    data: { container: arrived.id, verdicts, actions, needsApproval: true },
    sources: sources as unknown as Sources,
  } satisfies Answer<Record<string, unknown>>;
}
