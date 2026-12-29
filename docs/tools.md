# The six tools

This page is written by the server itself: every description and answer below is what it returns.

Each answer comes twice, as the text shown here and as structured data with the same `sources`.

## morning_brief

What needs a decision this morning across stores, stock and customers, in order of urgency. Start here.

It takes no input.

**Asked with** `{}`

> 4 things need a decision this morning.
>
> 1. **Visit Be'er Sheva today.** It sells 58% of the average store.
> 2. **Visit Ashdod today.** It sells 62% of the average store.
> 3. **Order 2,400 lanterns within 6 days.** Stock lasts 30 days and the best offer takes 24.
> 4. **Offer 941 people a lantern.** They own a tent and were active this season.
>
> Sources
> - Sales, Be'er Sheva: 58% of average, last visit 22 days ago
> - Sales, Ashdod: 62% of average, last visit 19 days ago
> - Stock, lantern: 2,850 left, 95 sold a day
> - Quotes, Supplier 19: 24 days to arrive
> - Customers, audiences: 941 own a tent but no lantern
>
> Sample data. Nothing was sent, ordered or changed.

## list_stores

Every store with its sales against the average and the days since anyone visited, the most urgent first.

| Input | Takes | Required | |
| --- | --- | --- | --- |
| `region` | `North`, `Centre`, `South` | No | Only this region. |
| `attention` | boolean | No | Only stores that need attention. |

**Asked with** `{"attention":true}`

> 3 of 14 stores, the most urgent first.
>
> | Store | Region | Sales vs average | Last visit |
> | --- | --- | --- | --- |
> | Be'er Sheva | South | 58% | 22 days ago |
> | Ashdod | Centre | 62% | 19 days ago |
> | Afula | North | 88% | 33 days ago |
>
> Sources
> - Sales, all stores: 14 stores, against their average
> - Visits, field log: days since the last visit to each
>
> Sample data. Nothing was sent, ordered or changed.

## plan_visits

Today's route for each person in the field, with the reason for the first stop. A suggestion: nobody is notified.

| Input | Takes | Required | |
| --- | --- | --- | --- |
| `person` | `Noa`, `Daniel`, `Yael` | No | Only this person's route. |

**Asked with** `{}`

> **Noa** starts in Ashdod: sells 62% of the average store.
> Ashdod → Rehovot → Rishon → Netanya
>
> **Daniel** starts in Afula: no visit for 33 days.
> Afula → Tiberias → Karmiel → Nahariya
>
> **Yael** starts in Be'er Sheva: sells 58% of the average store.
> Be'er Sheva → Kiryat Gat → Beit Shemesh → Jerusalem
>
> Sources
> - Sales, Ashdod: 62% of average, last visit 19 days ago
> - Sales, Afula: 88% of average, last visit 33 days ago
> - Sales, Be'er Sheva: 58% of average, last visit 22 days ago
>
> Sample data. Nothing was sent, ordered or changed.

## answer_customer

Drafts a reply to a customer's message from orders, stock and policy. Refunds, damage and anything it has no record of go to a person. The sample knows tents and orders 4790, 4821 and 4833. Nothing is sent.

| Input | Takes | Required | |
| --- | --- | --- | --- |
| `message` | string | Yes | The customer's message, in English. |

**Asked with** `{"message":"Where is my order 4821?"}`

> Clario can answer this. Order 4821 was found.
>
> > It's on its way. It will be with you by 16:00 today.
>
> Sources
> - Orders, 4821: Out for delivery
>
> Sample data. Nothing was sent, ordered or changed.

## compare_suppliers

What a lantern really costs from each supplier once freight and duty are added. The best offer changes with the quantity. Nothing is ordered.

| Input | Takes | Required | |
| --- | --- | --- | --- |
| `quantity` | integer, 100 to 100,000 | No | Units. 2,400 by default. |

**Asked with** `{"quantity":2400}`

> **Supplier 19** is the best offer for 2,400 lanterns: ₪52.80 each, landed, in 24 days. Supplier 31 quotes less, ₪38.60, but lands at ₪55.33 after freight and duty.
>
> | Supplier | Quote | Freight | Duty | Landed | Days |
> | --- | --- | --- | --- | --- | --- |
> | Supplier 19 | ₪42.10 | ₪5.90 | ₪4.80 | ₪52.80 | 24 |
> | Supplier 07 | ₪43.90 | ₪5.20 | ₪4.91 | ₪54.01 | 21 |
> | Supplier 31 | ₪38.60 | ₪11.70 | ₪5.03 | ₪55.33 | 35 |
>
> Waiting for a person to approve.
>
> Sources
> - Quotes, Supplier 19: ₪42.10 a unit, 24 days
> - Freight, Supplier 19: ₪14,160 a shipment
> - Customs, lanterns: 10% on goods and freight
>
> Sample data. Nothing was sent, ordered or changed.

## find_customers

How many customers who own one product are ready for another, and how the list was narrowed. Counts only, no names. Nobody is contacted.

| Input | Takes | Required | |
| --- | --- | --- | --- |
| `owns` | `tent`, `lantern`, `sleeping bag` | Yes | What they already own. |
| `offer` | `tent`, `lantern`, `sleeping bag` | Yes | What to offer them. |

**Asked with** `{"owns":"tent","offer":"lantern"}`

> **941 people** are worth offering a lantern.
>
> | Step | People |
> | --- | --- |
> | All customers | 18,400 |
> | Own a tent | 2,150 |
> | Bought or visited this season | 1,320 |
> | No lantern yet, and a good match | 941 |
>
> Nobody has been contacted.
>
> Sources
> - Customers, purchases: 2,150 own a tent
> - Customers, activity: 1,320 active this season
>
> Sample data. Nothing was sent, ordered or changed.
