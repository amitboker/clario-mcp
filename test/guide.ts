import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { connect, examples } from "./client.js";

type Field = { type?: string; enum?: string[]; description?: string; minimum?: number; maximum?: number };

const takes = ({ type, enum: options, minimum, maximum }: Field) =>
  options
    ? options.map((o) => `\`${o}\``).join(", ")
    : minimum === undefined
      ? type
      : `${type}, ${minimum.toLocaleString("en-US")} to ${maximum!.toLocaleString("en-US")}`;

/** docs/tools.md, written from what the server says about itself and answers. */
export async function guide({ client, call }: Awaited<ReturnType<typeof connect>>) {
  const { tools } = await client.listTools();
  const sections = [];
  for (const [name, args] of examples) {
    const tool = tools.find((t) => t.name === name)!;
    const { properties = {}, required = [] } = tool.inputSchema as {
      properties?: Record<string, Field>;
      required?: string[];
    };
    const inputs = Object.entries(properties).map(
      ([key, field]) =>
        `| \`${key}\` | ${takes(field)} | ${required.includes(key) ? "Yes" : "No"} | ${field.description} |`,
    );
    const { text } = (await call(name, args)).content[0]!;
    sections.push(
      `## ${name}\n\n${tool.description}\n\n` +
        (inputs.length
          ? `| Input | Takes | Required | |\n| --- | --- | --- | --- |\n${inputs.join("\n")}\n\n`
          : "It takes no input.\n\n") +
        `**Asked with** \`${JSON.stringify(args)}\`\n\n${text.replace(/^(?=.)/gm, "> ").replace(/^$/gm, ">")}`,
    );
  }
  return `# The eight tools

This page is written by the server itself: every description and answer below is what it returns.

Each answer comes twice, as the text shown here and as structured data with the same \`sources\`.

${sections.join("\n\n")}
`;
}

if (import.meta.url === pathToFileURL(process.argv[1]!).href) {
  const server = await connect();
  writeFileSync("docs/tools.md", await guide(server));
  await server.client.close();
}
