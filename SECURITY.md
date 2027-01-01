# Security

## It reaches nothing but itself

<picture>
  <source media="(max-width: 600px)" srcset="./.github/assets/reach-phone.svg">
  <img src="./.github/assets/reach.svg" alt="On your computer, Claude talks to Clario MCP, which reads only the sample data that comes with it. Your files, the internet and Clario’s systems are not connected." width="100%">
</picture>

It is a small program that runs on your computer, started by your MCP client, and
answers from a file of invented data that ships with it.

| It does not | How you can tell |
| --- | --- |
| Connect to Clario, CNAAN or any other server | The code opens no connection, and the tests end the server if it opens a connection |
| Ask for a key, a password or an account | It never reads the environment |
| Read, write or delete your files | It imports no file access, and the tests run it with writing blocked |
| Start other programs | The tests run it with that blocked too |
| Send, order or change anything | Every tool is read-only and declares it |

These are checked in [`test/server.test.ts`](./test/server.test.ts). Run them with `npm test`.

There is no Clario system behind this repository and no customer's data in it. Every product, shop,
person, supplier and number is made up.

## Check what you download

`clario.mcpb` holds the server in one file, its manifest, and the licences of the packages inside it. The
[release page](https://github.com/amitboker/clario-mcp/releases/latest) shows its SHA-256. To build the same
server yourself, run `npm ci && npm run bundle`.

## If you install with npx

`npx --allow-git=root github:…` downloads this repository and its dependencies and compiles it on your
computer. That is true of any package installed this way, so read [`package.json`](./package.json) first. The
only script of ours that runs is `tsc`. The two runtime dependencies are pinned to exact versions.

## Reporting a problem

Use [private vulnerability reporting](https://github.com/amitboker/clario-mcp/security/advisories/new) or
write to [hello@cnaan.dev](mailto:hello@cnaan.dev). Please do not post details in public.
