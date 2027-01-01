<p>
<a href="https://clario.co.il/platform/claude">
  <picture>
    <source media="(max-width: 600px)" srcset="./.github/assets/hero-phone.svg">
    <img src="./.github/assets/hero.svg" alt="Clario, where you already work. Ask about buying, distribution and customer service in Claude. Get one answer." width="100%">
  </picture>
</a>
</p>

<p align="center">
<a href="https://github.com/amitboker/clario-mcp/releases/latest/download/clario.mcpb"><picture><source media="(prefers-color-scheme: dark)" srcset="./.github/assets/add-claude-dark.svg"><img src="./.github/assets/add-claude-light.svg" alt="Download for Claude" height="48"></picture></a>
<a href="https://cursor.com/en/install-mcp?name=clario&amp;config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsIi0tYWxsb3ctZ2l0PXJvb3QiLCJnaXRodWI6YW1pdGJva2VyL2NsYXJpby1tY3AiXX0%3D"><picture><source media="(prefers-color-scheme: dark)" srcset="./.github/assets/add-cursor-dark.svg"><img src="./.github/assets/add-cursor-light.svg" alt="Add to Cursor" height="48"></picture></a>
<a href="https://insiders.vscode.dev/redirect/mcp/install?name=clario&amp;config=%7B%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22--allow-git%3Droot%22%2C%22github%3Aamitboker%2Fclario-mcp%22%5D%7D"><picture><source media="(prefers-color-scheme: dark)" srcset="./.github/assets/add-vscode-dark.svg"><img src="./.github/assets/add-vscode-light.svg" alt="Add to VS Code" height="48"></picture></a>
</p>

<p align="center">A free preview, on sample data. No account needed.</p>

<br>

## Ask once

Each part of [Clario](https://clario.co.il) adds what it knows.

<p>
<a href="./docs/tools.md#clario_container_plan">
  <picture>
    <source media="(max-width: 600px)" srcset="./.github/assets/ask-phone.svg">
    <img src="./.github/assets/ask.svg" alt="What should we push next? Scout, for buying: the flask earns most, 54%, and the enamel pot 46%. Care, for customers: the flask’s lid leaks, 23 complaints in four weeks. Field, for distribution: three good shops do not sell the pot yet. The answer: push the enamel pot, hold the flask. A plan is ready, and waits for a person to approve." width="100%">
  </picture>
</a>
</p>

<br>

## Connected in a minute

**Claude Desktop.** [Download the file](https://github.com/amitboker/clario-mcp/releases/latest/download/clario.mcpb), open it, and choose Install.

**Claude Code.** Paste this in your terminal.

```bash
claude mcp add clario -- npx -y --allow-git=root github:amitboker/clario-mcp
```

Then ask: *What should we push next?*

<a name="install"></a>

<details>
<summary>Cursor, VS Code and others</summary>

<br>

Use the buttons at the top, or add this to the settings of your client:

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

Everything except Claude Desktop needs [Node](https://nodejs.org) 22 or later. The first start takes a few
seconds, while it builds. `--allow-git=root` lets npm 12 install this one package from GitHub, and nothing
else from git.

</details>

<br>

## What you can ask

### Scout: what did the container really cost?

<p>
<a href="./docs/tools.md#scout_container">
  <picture>
    <source media="(max-width: 600px)" srcset="./.github/assets/scout-phone.svg">
    <img src="./.github/assets/scout.svg" alt="Container C-118 from the side, 83% full. Below it, the price of each product split into goods and duty, freight, and what is left: vacuum flask 54%, enamel pot 46%, travel mug 38%, food boxes 37% and folding crate 27%." width="100%">
  </picture>
</a>
</p>

Freight is shared by space. A folding crate pays far more of it than a flask.

<br>

### Field: where should Noa go today?

<p>
<a href="./docs/tools.md#field_plan_visits">
  <picture>
    <source media="(max-width: 600px)" srcset="./.github/assets/field-phone.svg">
    <img src="./.github/assets/field.svg" alt="Noa’s day on a map. First Ashdod, to win it back after 31 days without an order. Then Rehovot and Netanya, to offer the enamel pot." width="100%">
  </picture>
</a>
</p>

A route for each agent, with a reason for every stop.

<br>

### Care: what do we answer?

<p>
<a href="./docs/tools.md#care_answer_customer">
  <picture>
    <source media="(max-width: 600px)" srcset="./.github/assets/care-phone.svg">
    <img src="./.github/assets/care.svg" alt="A customer writes: my flask leaks, order 4790. A person should call today. The reply is drafted and nothing was sent. 23 customers say the same in four weeks, up from 6." width="100%">
  </picture>
</a>
</p>

It drafts what it can answer from a record. A fault goes to a person, with what is already known.

<br>

<details>
<summary>All eight tools</summary>

<br>

| Tool | What you get |
| --- | --- |
| [`clario_container_plan`](./docs/tools.md#clario_container_plan) | What to push, where, and what to hold |
| [`scout_container`](./docs/tools.md#scout_container) | What each product really cost to land, and its margin |
| [`scout_plan_container`](./docs/tools.md#scout_plan_container) | What goes in the next container, and when to order it |
| [`field_points_of_sale`](./docs/tools.md#field_points_of_sale) | The real profit of each shop, and which are about to leave |
| [`field_where_to_sell`](./docs/tools.md#field_where_to_sell) | The shops that should carry a product and do not |
| [`field_plan_visits`](./docs/tools.md#field_plan_visits) | A route for each agent, with a reason for every stop |
| [`care_recurring_issues`](./docs/tools.md#care_recurring_issues) | What customers complain about, and what is growing |
| [`care_answer_customer`](./docs/tools.md#care_answer_customer) | A drafted reply, or a handover to a person |

</details>

<br>

## It reaches nothing but itself

<p>
<a href="./SECURITY.md">
  <picture>
    <source media="(max-width: 600px)" srcset="./.github/assets/reach-phone.svg">
    <img src="./.github/assets/reach.svg" alt="On your computer, Claude talks to Clario MCP, which reads only the sample data that comes with it. Your files, the internet and Clario’s systems are not connected." width="100%">
  </picture>
</a>
</p>

**It shows its sources.** Every answer says where it comes from.<br>
**It does not guess.** With no record to go by, it says so.<br>
**It does not act.** It plans. A person approves.

The business is invented: every product, shop, person and number. There is no setting that connects this
preview to Clario. It shows how the parts are meant to work together, not which of them are available today.
[Read how it is tested](./SECURITY.md).

<br>

## Now ask about your own business

[Get a demo](https://clario.co.il), or write to [hello@cnaan.dev](mailto:hello@cnaan.dev).

<br>

<sub>Clario is a product by [Cnaan](https://cnaan.dev). Claude is made by Anthropic. The code is under the
[MIT License](./LICENSE); the Clario and Cnaan names and logos are not part of it.</sub>
