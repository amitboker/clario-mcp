import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

export type Result = {
  isError?: boolean;
  content: { text: string }[];
  structuredContent: Record<string, any>;
};

/** One question for each tool. */
export const examples: [string, Record<string, unknown>][] = [
  ["morning_brief", {}],
  ["list_stores", { attention: true }],
  ["plan_visits", {}],
  ["answer_customer", { message: "Where is my order 4821?" }],
  ["compare_suppliers", { quantity: 2400 }],
  ["find_customers", { owns: "tent", offer: "lantern" }],
];

/** The real server, unable to write files, start programs or use a network. */
export async function connect() {
  const client = new Client({ name: "test", version: "0" });
  await client.connect(
    new StdioClientTransport({
      command: process.execPath,
      args: [
        "--permission",
        "--allow-fs-read=*",
        "--import",
        "./.test/no-network.js",
        process.env["SERVER"] ?? "dist/index.js",
      ],
    }),
  );
  const call = async (name: string, args: Record<string, unknown> = {}) =>
    (await client.callTool({ name, arguments: args })) as unknown as Result;
  return { client, call };
}
