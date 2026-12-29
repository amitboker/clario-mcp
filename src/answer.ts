/** Where a piece of an answer comes from: the system, the record, what it says. */
export type Source = { system: string; record: string; says: string };

/** An answer without a source does not compile. */
export type Sources = readonly [Source, ...Source[]];

export const NOTE = "Sample data. Nothing was sent, ordered or changed.";

export type Answer<T extends Record<string, unknown>> = {
  text: string;
  data: T;
  sources: Sources;
};

/** What an agent receives: text to read out, and the same thing as data. */
export function toResult({ text, data, sources }: Answer<Record<string, unknown>>) {
  const list = sources.map((s) => `- ${s.system}, ${s.record}: ${s.says}`);
  return {
    content: [
      { type: "text" as const, text: `${text}\n\nSources\n${list.join("\n")}\n\n${NOTE}` },
    ],
    structuredContent: { ...data, sources: [...sources], note: NOTE },
  };
}

export function table(head: readonly string[], rows: readonly (readonly string[])[]) {
  const line = (cells: readonly string[]) => `| ${cells.join(" | ")} |`;
  return [line(head), line(head.map(() => "---")), ...rows.map(line)].join("\n");
}

export const count = (n: number) => n.toLocaleString("en-US");
export const shekels = (n: number) => `₪${n.toFixed(2)}`;
export const percent = (ratio: number) => `${Math.round(ratio * 100)}%`;
