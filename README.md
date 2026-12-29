<a href="https://clario.co.il">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/hero-dark.svg">
    <img src="./.github/assets/hero-light.svg" alt="Clario MCP. Ask your business. See where the answer came from." width="100%">
  </picture>
</a>

<br>

[Clario](https://clario.co.il) is an operating system for commerce. This is a preview of working with it from
the assistant you already use: ask in plain words, get the decision that is waiting, and see which records it
came from.

It runs on your computer, on the data of an invented outdoor retailer. No account, no key, and no connection
to anything.

<a href="https://github.com/amitboker/clario-mcp/releases/latest/download/clario.mcpb"><picture><source media="(prefers-color-scheme: dark)" srcset="./.github/assets/add-claude-dark.svg"><img src="./.github/assets/add-claude-light.svg" alt="Download for Claude" height="44"></picture></a>
<a href="https://cursor.com/en/install-mcp?name=clario&amp;config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsIi0tYWxsb3ctZ2l0PXJvb3QiLCJnaXRodWI6YW1pdGJva2VyL2NsYXJpby1tY3AiXX0%3D"><picture><source media="(prefers-color-scheme: dark)" srcset="./.github/assets/add-cursor-dark.svg"><img src="./.github/assets/add-cursor-light.svg" alt="Add to Cursor" height="44"></picture></a>
<a href="https://insiders.vscode.dev/redirect/mcp/install?name=clario&amp;config=%7B%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22--allow-git%3Droot%22%2C%22github%3Aamitboker%2Fclario-mcp%22%5D%7D"><picture><source media="(prefers-color-scheme: dark)" srcset="./.github/assets/add-vscode-dark.svg"><img src="./.github/assets/add-vscode-light.svg" alt="Add to VS Code" height="44"></picture></a>

For Claude Desktop, open the downloaded file and choose Install. For [Claude Code and the rest](#install), it
is one line.

<br>

## What needs a decision this morning?

<a href="./docs/tools.md#morning_brief">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/morning-dark.svg">
    <img src="./.github/assets/morning-light.svg" alt="Four decisions, each with a small chart of the figure behind it: visit Be’er Sheva, visit Ashdod, order 2,400 lanterns within 6 days, and offer 941 people a lantern." width="100%">
  </picture>
</a>

The brief looks across stores, stock and customers, and puts the most urgent first.

<br>

## Which stores need a visit?

<a href="./docs/tools.md#list_stores">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/stores-dark.svg">
    <img src="./.github/assets/stores-light.svg" alt="Fourteen stores against the average. Three are marked: Afula, with no visit for 33 days, Ashdod at 62% and Be’er Sheva at 58%." width="100%">
  </picture>
</a>

Weak sales raise a flag. So does a store nobody has been to for a month.

<br>

## Where should Noa go today?

<a href="./docs/tools.md#plan_visits">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/route-dark.svg">
    <img src="./.github/assets/route-light.svg" alt="A map with Noa’s route: first Ashdod, which sells 62% of the average store, then Rehovot, Rishon and Netanya." width="100%">
  </picture>
</a>

Ashdod, Rehovot, Rishon and Netanya. It starts where the visit matters most, then drives to the nearest next.

<br>

## Which supplier is really cheapest?

<a href="./docs/tools.md#compare_suppliers">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/suppliers-dark.svg">
    <img src="./.github/assets/suppliers-light.svg" alt="The cost of a lantern from three suppliers, split into quote, freight and duty. For 2,400 lanterns Supplier 19 is cheapest at ₪52.80 each. For 6,000 it is Supplier 31 at ₪47.61." width="100%">
  </picture>
</a>

The lowest quote loses at 2,400 lanterns, where Supplier 19 lands at ₪52.80 each. At 6,000 it wins, at ₪47.61.

<br>

## What do we answer?

<a href="./docs/tools.md#answer_customer">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/customer-dark.svg">
    <img src="./.github/assets/customer-light.svg" alt="Two customers. One asks where order 4821 is, and Clario drafts an answer from the order. The other wants a refund for something torn, and it goes to a person, as the returns policy says." width="100%">
  </picture>
</a>

It drafts what it can answer from a record. What a person should decide goes to a person.

<br>

## Who might want a lantern?

<a href="./docs/tools.md#find_customers">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/people-dark.svg">
    <img src="./.github/assets/people-light.svg" alt="18,400 customers drawn as rows of marks. 2,150 own a tent, 1,320 of those were active this season, and 941 of those have no lantern yet." width="100%">
  </picture>
</a>

941 people, and the way it got to them. Counts only, no names.

<br>

## Install

**Claude Desktop.** [Download clario.mcpb](https://github.com/amitboker/clario-mcp/releases/latest/download/clario.mcpb), open it and choose Install.

**Claude Code**

```bash
claude mcp add clario -- npx -y --allow-git=root github:amitboker/clario-mcp
```

**Any other client**

```json
{
  "mcpServers": {
    "clario": {
      "command": "npx",
      "args": ["-y", "--allow-git=root", "github:amitboker/clario-mcp"]
    }
  }
}
```

These two, and the buttons for Cursor and VS Code, need [Node](https://nodejs.org) 22 or later. The first
start takes a few seconds while it builds. `--allow-git=root` lets npm 12 install this one package from
GitHub, and nothing else from git.

Then ask any of the questions above, or run the `start_the_day` prompt.

<br>

## Six tools

| Tool | What you get |
| --- | --- |
| [`morning_brief`](./docs/tools.md#morning_brief) | What needs a decision today, the most urgent first |
| [`list_stores`](./docs/tools.md#list_stores) | Every store against the average, and who has not been visited |
| [`plan_visits`](./docs/tools.md#plan_visits) | Today's route for each person, with the reason for the first stop |
| [`answer_customer`](./docs/tools.md#answer_customer) | A drafted reply, or a handover when a person should decide |
| [`compare_suppliers`](./docs/tools.md#compare_suppliers) | The real cost of a unit, after freight and duty |
| [`find_customers`](./docs/tools.md#find_customers) | How many people are ready for an offer, and how the list was narrowed |

**It shows its sources.** An answer without one does not compile.<br>
**It does not guess.** With no record of something, it says so.<br>
**It does not act.** It suggests, and a person decides.

<br>

## What it can reach

<a href="./SECURITY.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/reach-dark.svg">
    <img src="./.github/assets/reach-light.svg" alt="Your assistant talks to Clario MCP, which reads only the sample data that ships with it. It has no connection to your files, keys or programs, to Clario and CNAAN, or to the internet." width="100%">
  </picture>
</a>

The numbers are worked out by the tools, but the business is invented: every store, person, supplier and
customer. This server is not connected to Clario, and there is no setting that connects it. The tests run the
real server with the network, writing files and starting programs blocked. [Read how](./SECURITY.md).

<br>

## See it on your own data

[Talk to us](mailto:hello@cnaan.dev), or start at [clario.co.il](https://clario.co.il).

<br>

<sub>The code is under the [MIT License](./LICENSE). The Clario and CNAAN names and logos are not part of it.
A product by [cnaan.dev](https://cnaan.dev).</sub>
