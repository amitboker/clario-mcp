# The eight tools

This page is written by the server itself: every description and answer below is what it returns.

Each answer comes twice, as the text shown here and as structured data with the same `sources`.

## clario_container_plan

Joins Scout, Field and Care: which products from the last container are worth pushing, where to place them, which to hold because customers keep complaining, and a plan for the field agents. Start here. A plan only: a person approves it.

It takes no input.

**Asked with** `{}`

> **Hold the vacuum flask.** A 54% margin, but the lid leaks: 23 tickets in four weeks, up from 6.
>
> **Push the enamel pot.** A 46% margin, with no recurring complaints. Best places: Netanya (about 116 a month, ₪3,332), Nahariya (about 77 a month, ₪2,211), Rehovot (about 47 a month, ₪1,350).
>
> The plan
> 1. Warehouse: check the vacuum flasks from C-118 before any leave. They come from Supplier 07, like the ones customers returned.
> 2. Noa: offer the enamel pot in Netanya and Rehovot.
> 3. Daniel: offer the enamel pot in Nahariya.
>
> Waiting for a person to approve. Nobody has been told.
>
> Sources
> - Scout, C-118, vacuum flask: 54% margin after landed cost
> - Care, vacuum flask: The lid leaks: 23 tickets in four weeks, up from 6
> - Scout, C-118, enamel pot: 46% margin after landed cost
> - Field, Netanya: does not sell the enamel pot yet
> - Field, Nahariya: does not sell the enamel pot yet
> - Field, Rehovot: does not sell the enamel pot yet
>
> Sample data. Nothing was sent, ordered or changed.

## scout_container

What each product in the last container really cost once freight and duty are added, and its margin.

It takes no input.

**Asked with** `{}`

> Container **C-118** arrived 2 days ago, 83% full. The vacuum flask has the best margin, 54%, and the folding crate the thinnest, 27%.
>
> | Product | Units | Goods | Freight | Duty | Landed | Price | Margin |
> | --- | --- | --- | --- | --- | --- | --- | --- |
> | vacuum flask | 2,400 | ₪15.17 | ₪1.25 | ₪1.97 | ₪18.39 | ₪39.90 | 54% |
> | enamel pot | 2,000 | ₪25.16 | ₪4.55 | ₪3.57 | ₪33.28 | ₪62.00 | 46% |
> | travel mug | 2,400 | ₪8.14 | ₪0.72 | ₪1.06 | ₪9.92 | ₪15.90 | 38% |
> | food boxes | 2,400 | ₪13.32 | ₪2.49 | ₪1.90 | ₪17.71 | ₪27.90 | 37% |
> | folding crate | 2,000 | ₪10.73 | ₪3.60 | ₪1.72 | ₪16.04 | ₪21.90 | 27% |
>
> Sources
> - Scout, C-118: 5 products, 56.3 m³
> - Scout, freight: ₪27,000, shared by volume
> - Scout, customs: 12% on goods and freight
>
> Sample data. Nothing was sent, ordered or changed.

## scout_plan_container

What to put in the next container, by what runs out first, how full it gets and when to order. Leaves out products with a recurring fault. Nothing is ordered.

| Input | Takes | Required | |
| --- | --- | --- | --- |
| `size` | `20ft`, `40ft` | No | 20ft by default. |

**Asked with** `{"size":"20ft"}`

> A 20ft container, 99% full, at ₪571 of freight a cubic metre. Order within 15 days: the food boxes run out in 65, and an order takes 50.
>
> | Product | Units | Volume | Stock lasts |
> | --- | --- | --- | --- |
> | food boxes | 2,880 | 15.0 m³ | 65 days |
> | folding crate | 1,970 | 14.8 m³ | 71 days |
>
> Left out: travel mug (lasts 101 days, so it can wait), enamel pot (lasts 105 days, so it can wait), vacuum flask (customers keep reporting a fault).
>
> Waiting for a person to approve.
>
> Sources
> - Scout, food boxes: 2,520 in stock, 50 days to arrive
> - Field, orders: 38.5 food boxes sold a day
> - Care, vacuum flask: The lid leaks, 23 tickets
>
> Sample data. Nothing was sent, ordered or changed.

## field_points_of_sale

The real profit of each point of sale after the goods and the cost of serving it, and which are at risk of leaving because their orders stopped.

| Input | Takes | Required | |
| --- | --- | --- | --- |
| `region` | `North`, `Centre`, `South` | No | Only this region. |
| `atRisk` | boolean | No | Only points at risk of leaving. |

**Asked with** `{}`

> 14 of 14 points of sale, by profit after the goods and the cost of serving each. At risk of leaving: **Be'er Sheva** (27 days without an order, usually 10), **Ashdod** (31 days without an order, usually 12).
>
> | Point of sale | Region | Sales a month | Profit a month | Last order |
> | --- | --- | --- | --- | --- |
> | Haifa | North | ₪31,000 | ₪8,880 | 6 days ago |
> | Jerusalem | South | ₪27,500 | ₪7,075 | 8 days ago |
> | Netanya | Centre | ₪22,000 | ₪5,720 | 10 days ago |
> | Rishon | Centre | ₪24,000 | ₪5,320 | 9 days ago |
> | Be'er Sheva | South | ₪21,000 | ₪4,960 | 27 days ago, at risk |
> | Ashdod | Centre | ₪19,000 | ₪4,550 | 31 days ago, at risk |
> | Rehovot | Centre | ₪18,500 | ₪4,390 | 11 days ago |
> | Tel Aviv | Centre | ₪48,000 | ₪3,620 | 4 days ago |
> | Nahariya | North | ₪14,500 | ₪3,220 | 12 days ago |
> | Beit Shemesh | South | ₪14,000 | ₪3,060 | 12 days ago |
> | Tiberias | North | ₪13,000 | ₪2,450 | 13 days ago |
> | Karmiel | North | ₪12,500 | ₪2,325 | 9 days ago |
> | Kiryat Gat | South | ₪10,500 | ₪1,760 | 13 days ago |
> | Afula | North | ₪11,000 | ₪360 | 11 days ago |
>
> Sources
> - Field, points of sale: sales, margin and cost to serve, by month
> - Field, orders: days since the last, against the usual gap
>
> Sample data. Nothing was sent, ordered or changed.

## field_where_to_sell

Points of sale that do not carry a product yet, with the units and profit that similar points suggest. No similar point, no suggestion.

| Input | Takes | Required | |
| --- | --- | --- | --- |
| `product` | `vacuum flask`, `enamel pot`, `food boxes`, `folding crate`, `travel mug` | Yes | The product to place. |

**Asked with** `{"product":"enamel pot"}`

> **Netanya** first: about 116 a month, for ₪3,332 of profit.
>
> | Point of sale | Agent | Units a month | Profit a month | Judging by |
> | --- | --- | --- | --- | --- |
> | Netanya | Noa | 116 | ₪3,332 | Haifa, Jerusalem, Be'er Sheva, Ashdod |
> | Nahariya | Daniel | 77 | ₪2,211 | Haifa, Jerusalem, Be'er Sheva, Ashdod |
> | Rehovot | Noa | 47 | ₪1,350 | Rishon, Karmiel |
> | Beit Shemesh | Yael | 35 | ₪1,005 | Rishon, Karmiel |
> | Kiryat Gat | Yael | 26 | ₪747 | Rishon, Karmiel |
>
> An estimate from similar points, not a promise.
>
> Sources
> - Field, Haifa, Jerusalem, Be'er Sheva, Ashdod: similar points that sell the enamel pot
> - Scout, enamel pot: ₪28.72 of profit on a unit, 46%
>
> Sample data. Nothing was sent, ordered or changed.

## field_plan_visits

A route for each field agent, with one action at every stop: win back a point that went quiet, offer a product, or review the terms. A suggestion: nobody is notified.

| Input | Takes | Required | |
| --- | --- | --- | --- |
| `agent` | `Noa`, `Daniel`, `Yael` | No | Only this agent. |
| `product` | `vacuum flask`, `enamel pot`, `food boxes`, `folding crate`, `travel mug` | No | The product to offer. The enamel pot by default. |

**Asked with** `{}`

> **Noa**
> 1. Ashdod. Win back: 31 days without an order, usually 12.
> 2. Rehovot. Offer the enamel pot: about 47 a month.
> 3. Netanya. Offer the enamel pot: about 116 a month.
>
> **Daniel**
> 1. Nahariya. Offer the enamel pot: about 77 a month.
> 2. Afula. Review the terms: only ₪360 of profit a month.
>
> **Yael**
> 1. Be'er Sheva. Win back: 27 days without an order, usually 10.
> 2. Kiryat Gat. Offer the enamel pot: about 26 a month.
> 3. Beit Shemesh. Offer the enamel pot: about 35 a month.
>
> Waiting for a person to approve. Nobody has been told.
>
> Sources
> - Field, Ashdod: 31 days without an order, usually 12
> - Field, Nahariya: ₪3,220 profit a month
> - Field, Be'er Sheva: 27 days without an order, usually 10
>
> Sample data. Nothing was sent, ordered or changed.

## care_recurring_issues

What customers complain about by product, what is growing, and the container most of it traces to.

| Input | Takes | Required | |
| --- | --- | --- | --- |
| `product` | `vacuum flask`, `enamel pot`, `food boxes`, `folding crate`, `travel mug` | No | Only this product. |

**Asked with** `{}`

> **The lid leaks** (vacuum flask): 23 tickets in four weeks, up from 6. Most trace to container C-104.
>
> | Product | Problem | Last 4 weeks | 4 weeks before | Recurring |
> | --- | --- | --- | --- | --- |
> | vacuum flask | The lid leaks | 23 | 6 | Yes |
> | food boxes | A clip broke | 5 | 5 | No |
> | enamel pot | Arrived chipped | 3 | 3 | No |
> | travel mug | The wrong colour came | 2 | 2 | No |
>
> Sources
> - Care, vacuum flask: 29 tickets in eight weeks
> - Care, food boxes: 10 tickets in eight weeks
> - Care, enamel pot: 6 tickets in eight weeks
> - Care, travel mug: 4 tickets in eight weeks
>
> Sample data. Nothing was sent, ordered or changed.

## care_answer_customer

Drafts a reply to a customer's message from their order and the policy. Faults, refunds and anything without a record go to a person, with what is already known. The sample has orders 4790, 4821 and 4833. Nothing is sent.

| Input | Takes | Required | |
| --- | --- | --- | --- |
| `message` | string | Yes | The customer's message, in English. |

**Asked with** `{"message":"My flask leaks. Order 4790."}`

> This one goes to a person. Faults and refunds are not decided automatically. 23 tickets this month say the same about the vacuum flask.
>
> > I'm sorry about that. Someone from our team will call you today.
>
> Sources
> - Care, Returns, section 2: Faults and refunds: a person decides
> - Care, Order 4790: vacuum flask, delivered
> - Care, vacuum flask: The lid leaks, 23 tickets
>
> Sample data. Nothing was sent, ordered or changed.
