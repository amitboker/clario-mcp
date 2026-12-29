/**
 * Builds clario.mcpb, the file Claude Desktop installs with a double click:
 * the server in one file, its manifest, and the licences of what it contains.
 */
import { execFileSync } from "node:child_process";
import { cpSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const run = (command, ...args) => execFileSync(command, args, { stdio: "inherit" });

/* esbuild, exactly as scripts/package-lock.json has it, running nothing on install. */
run("npm", "ci", "--prefix", "scripts", "--ignore-scripts", "--no-audit", "--no-fund");

const out = "bundle/server";
rmSync(out, { recursive: true, force: true });

run(
  "scripts/node_modules/.bin/esbuild", "src/index.ts", "--bundle", "--platform=node", "--target=node22", "--format=esm",
  `--outfile=${out}/index.mjs`, "--metafile=.test/bundle.json",
  "--banner:js=import{createRequire}from'node:module';const require=createRequire(import.meta.url);",
);

const { inputs } = JSON.parse(readFileSync(".test/bundle.json", "utf8"));
const packages = new Set(
  Object.keys(inputs).flatMap((path) => path.match(/^node_modules\/((?:@[^/]+\/)?[^/]+)/)?.[1] ?? []),
);
const notices = [...packages].sort().map((name) => {
  const folder = `node_modules/${name}`;
  const licence = readdirSync(folder).find((file) => /^licen[cs]e/i.test(file));
  if (!licence) throw new Error(`${name} ships no licence`);
  return `${name}\n\n${readFileSync(`${folder}/${licence}`, "utf8").trim()}\n`;
});
writeFileSync(`${out}/THIRD-PARTY.txt`, notices.join(`\n${"-".repeat(72)}\n\n`));
cpSync("LICENSE", `${out}/LICENSE`);

/* A .mcpb file is a zip with the manifest at its root. -D: Claude cannot open one that lists folders. */
rmSync("clario.mcpb", { force: true });
execFileSync("zip", ["-X", "-D", "-q", "-r", "../clario.mcpb", "manifest.json", "icon.png", "server"], { cwd: "bundle" });
