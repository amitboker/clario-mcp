<a href="https://clario.co.il">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/hero-dark.svg">
    <img src="./.github/assets/hero-light.svg" alt="Clario MCP. One question, across your whole business." width="100%">
  </picture>
</a>

<br>

[Clario](https://clario.co.il) is a business operating system for importers, distributors and consumer brands.
**Scout** buys and imports, **Field** runs distribution and field sales, and **Care** looks after customers.

This is a preview of asking all three at once, from the assistant you already use. It runs on your computer,
on the data of an invented importer of kitchen and home goods. No account, no key, and no connection to
anything.

<a href="https://github.com/amitboker/clario-mcp/releases/latest/download/clario.mcpb"><picture><source media="(prefers-color-scheme: dark)" srcset="./.github/assets/add-claude-dark.svg"><img src="./.github/assets/add-claude-light.svg" alt="Download for Claude" height="44"></picture></a>
<a href="https://cursor.com/en/install-mcp?name=clario&amp;config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsIi0tYWxsb3ctZ2l0PXJvb3QiLCJnaXRodWI6YW1pdGJva2VyL2NsYXJpby1tY3AiXX0%3D"><picture><source media="(prefers-color-scheme: dark)" srcset="./.github/assets/add-cursor-dark.svg"><img src="./.github/assets/add-cursor-light.svg" alt="Add to Cursor" height="44"></picture></a>
<a href="https://insiders.vscode.dev/redirect/mcp/install?name=clario&amp;config=%7B%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22--allow-git%3Droot%22%2C%22github%3Aamitboker%2Fclario-mcp%22%5D%7D"><picture><source media="(prefers-color-scheme: dark)" srcset="./.github/assets/add-vscode-dark.svg"><img src="./.github/assets/add-vscode-light.svg" alt="Add to VS Code" height="44"></picture></a>

For Claude Desktop, open the downloaded file and choose Install. For [Claude Code and the rest](#install), it
is one line.

<br>

## The question no single system can answer

<a href="./docs/tools.md#clario_container_plan">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/ask-dark.svg">
    <img src="./.github/assets/ask-light.svg" alt="The question: which products from the last container are worth pushing, where should we place them, and do customers keep complaining about any of them? Scout shows the margin on each product, Field shows three shops that could sell the enamel pot, and Care shows tickets about leaking lids growing. The answer: push the enamel pot, hold the vacuum flask." width="100%">
  </picture>
</a>

Scout alone would push the vacuum flask, with the best margin in the container at 54%. Care knows it leaks.
So the plan is the enamel pot, at 46%, in Netanya, Nahariya and Rehovot, and a check on the flasks before any
leave the warehouse.

It ends as a plan for the field agents, and it waits for a person to approve.

<br>

## Scout, for buying and import

### What did the last container really cost?

<a href="./docs/tools.md#scout_container">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/container-dark.svg">
    <img src="./.github/assets/container-light.svg" alt="Container C-118 from the side, 83% full. Below it, the price of each product split into goods, freight, duty and margin: vacuum flask 54%, enamel pot 46%, travel mug 38%, food boxes 37% and folding crate 27%." width="100%">
  </picture>
</a>

Freight is shared by the space each product takes, so a folding crate pays far more of it than a flask.

### What goes in the next one?

<a href="./docs/tools.md#scout_plan_container">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/next-dark.svg">
    <img src="./.github/assets/next-light.svg" alt="Two ways to ship the next order. A 20 foot container is 99% full, at ₪571 of freight a cubic metre. A 40 foot one is 56% full, at ₪712." width="100%">
  </picture>
</a>

What runs out first goes in first. A 20 foot container fills up and brings freight to ₪571 a cubic metre. The
flask stays out until its lid is fixed.

<br>

## Field, for distribution

### Which shops are really worth it?

<a href="./docs/tools.md#field_points_of_sale">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/points-dark.svg">
    <img src="./.github/assets/points-light.svg" alt="Fourteen points of sale ranked twice, by monthly sales and by monthly profit. Tel Aviv is first in sales, with ₪48,000, and eighth in profit, with ₪3,620." width="100%">
  </picture>
</a>

Tel Aviv buys the most and comes eighth in profit, once its thin margin and the cost of serving it are counted.

### Where should Noa go today?

<a href="./docs/tools.md#field_plan_visits">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/route-dark.svg">
    <img src="./.github/assets/route-light.svg" alt="A map with Noa’s route: first Ashdod, to win it back after 31 days with no order, then Rehovot and Netanya, to offer the enamel pot." width="100%">
  </picture>
</a>

Ashdod first: it orders every 12 days and has been quiet for 31. Then two shops that should carry the enamel
pot, judging by [similar ones that do](./docs/tools.md#field_where_to_sell).

<br>

## Care, for customers

### What do they keep complaining about?

<a href="./docs/tools.md#care_recurring_issues">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/issues-dark.svg">
    <img src="./.github/assets/issues-light.svg" alt="Tickets a week about leaking flask lids: 1, 2, 1, 2, then 3, 5, 7 and 8. That is 23 in four weeks, up from 6. Complaints about food boxes, the enamel pot and the travel mug stay flat." width="100%">
  </picture>
</a>

23 tickets in four weeks, up from 6, and most trace to one earlier container.

### What do we answer?

<a href="./docs/tools.md#care_answer_customer">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/customer-dark.svg">
    <img src="./.github/assets/customer-light.svg" alt="Two customers. One asks where order 4821 is, and Care drafts an answer from the order. The other says a flask leaks, and it goes to a person, along with the 23 tickets that say the same." width="100%">
  </picture>
</a>

It drafts what it can answer from a record. A fault or a refund goes to a person, with what is already known.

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

Then ask the question at the top, or run the `last_container` prompt.

<br>

## Eight tools

| Tool | What you get |
| --- | --- |
| **Across Clario** | |
| [`clario_container_plan`](./docs/tools.md#clario_container_plan) | What to push, where, and what to hold |
| **Scout** | |
| [`scout_container`](./docs/tools.md#scout_container) | What each product really cost to land, and its margin |
| [`scout_plan_container`](./docs/tools.md#scout_plan_container) | What goes in the next container, and when to order it |
| **Field** | |
| [`field_points_of_sale`](./docs/tools.md#field_points_of_sale) | The real profit of each shop, and which are about to leave |
| [`field_where_to_sell`](./docs/tools.md#field_where_to_sell) | The shops that should carry a product and do not |
| [`field_plan_visits`](./docs/tools.md#field_plan_visits) | A route for each agent, with a reason for every stop |
| **Care** | |
| [`care_recurring_issues`](./docs/tools.md#care_recurring_issues) | What customers complain about, and what is growing |
| [`care_answer_customer`](./docs/tools.md#care_answer_customer) | A drafted reply, or a handover to a person |

**It shows its sources.** An answer without one does not compile.<br>
**It does not guess.** With no similar shop or record to go by, it says so.<br>
**It does not act.** It plans, and a person approves.

<br>

## What it can reach

<a href="./SECURITY.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/reach-dark.svg">
    <img src="./.github/assets/reach-light.svg" alt="Your assistant talks to Clario MCP, which reads only the sample data that ships with it. It has no connection to your files, keys or programs, to Clario and CNAAN, or to the internet." width="100%">
  </picture>
</a>

The numbers are worked out by the tools, but the business is invented: every product, shop, person and
supplier. This server is not connected to Clario, and there is no setting that connects it. It shows how the
capabilities are meant to work together, not which of them are available today. The tests run the
real server with the network, writing files and starting programs blocked. [Read how](./SECURITY.md).

<br>

## See it on your own data

[Talk to us](mailto:hello@cnaan.dev), or start at [clario.co.il](https://clario.co.il).

<br>

<sub>The code is under the [MIT License](./LICENSE). The Clario and CNAAN names and logos are not part of it.
A product by [cnaan.dev](https://cnaan.dev).</sub>
