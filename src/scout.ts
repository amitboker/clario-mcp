/* Scout: procurement and import. */
import { count, percent, shekels, table, type Answer } from "./answer.js";
import { recurring } from "./care.js";
import {
  arrived,
  catalogue,
  containers,
  dutyRate,
  leadDays,
  points,
  products,
  shekelsPerDollar,
  type Product,
  type Size,
} from "./sample.js";

const agorot = (n: number) => Math.round(n * 100) / 100;
const cubicMetres = (product: Product, units: number) => (catalogue[product].litres * units) / 1000;
const volumeOf = (units: Readonly<Record<Product, number>>) =>
  products.reduce((sum, p) => sum + cubicMetres(p, units[p]), 0);

/** What one unit from the last container really cost, and the margin on it. */
export function landed(product: Product) {
  const { dollars, litres, price } = catalogue[product];
  const goods = dollars * shekelsPerDollar;
  const freight = (containers[arrived.size].freight / volumeOf(arrived.units)) * (litres / 1000);
  const duty = (goods + freight) * dutyRate;
  const cost = goods + freight + duty;
  return {
    product,
    units: arrived.units[product],
    goods: agorot(goods),
    freight: agorot(freight),
    duty: agorot(duty),
    landed: agorot(cost),
    price,
    profit: agorot(price - cost),
    margin: Math.round((1 - cost / price) * 1000) / 1000,
  };
}

export const byMargin = () => products.map(landed).toSorted((a, b) => b.margin - a.margin);

export function reviewContainer() {
  const lines = byMargin();
  const best = lines[0]!;
  const last = lines.at(-1)!;
  const used = volumeOf(arrived.units) / containers[arrived.size].holds;
  return {
    text: `Container **${arrived.id}** arrived ${arrived.daysAgo} days ago, ${percent(used)} full. The ${best.product} has the best margin, ${percent(best.margin)}, and the ${last.product} the thinnest, ${percent(last.margin)}.\n\n${table(
      ["Product", "Units", "Goods", "Freight", "Duty", "Landed", "Price", "Margin"],
      lines.map((l) => [
        l.product,
        count(l.units),
        shekels(l.goods),
        shekels(l.freight),
        shekels(l.duty),
        shekels(l.landed),
        shekels(l.price),
        percent(l.margin),
      ]),
    )}`,
    data: { container: arrived.id, daysAgo: arrived.daysAgo, full: agorot(used), lines },
    sources: [
      { system: "Scout", record: arrived.id, says: `${products.length} products, ${volumeOf(arrived.units).toFixed(1)} m³` },
      { system: "Scout", record: "freight", says: `₪${count(containers[arrived.size].freight)}, shared by volume` },
      { system: "Scout", record: "customs", says: `${percent(dutyRate)} on goods and freight` },
    ],
  } satisfies Answer<Record<string, unknown>>;
}

/** Stock should last this long once the next container is on the shelf. */
const COVER_DAYS = 90;

const soldPerDay = (product: Product) =>
  points.reduce((sum, p) => sum + (p.buys[product] ?? 0), 0) / 30;

/** Whatever runs out first goes in first. A product customers keep returning waits. */
export function planContainer({ size = "20ft" }: { size?: Size | undefined }) {
  const held = recurring().map((i) => i.product);
  const { holds, freight } = containers[size];
  let room = holds;
  const lines = [];
  const left = [];
  const needs = products
    .map((product) => {
      const { inStock } = catalogue[product];
      const daily = soldPerDay(product);
      return {
        product,
        daysLeft: Math.floor(inStock / daily),
        units: Math.ceil(((leadDays + COVER_DAYS) * daily - inStock) / 10) * 10,
      };
    })
    .toSorted((a, b) => a.daysLeft - b.daysLeft);
  for (const need of needs) {
    const volume = cubicMetres(need.product, need.units);
    if (held.includes(need.product)) left.push({ product: need.product, reason: "Customers keep reporting a fault" });
    else if (volume > room) left.push({ product: need.product, reason: `Lasts ${need.daysLeft} days, so it can wait` });
    else {
      lines.push({ ...need, cubicMetres: agorot(volume) });
      room -= volume;
    }
  }
  const used = holds - room;
  const orderWithin = lines[0]!.daysLeft - leadDays;
  return {
    text: `A ${size} container, ${percent(used / holds)} full, at ₪${count(Math.round(freight / used))} of freight a cubic metre. Order within ${orderWithin} days: the ${lines[0]!.product} run out in ${lines[0]!.daysLeft}, and an order takes ${leadDays}.\n\n${table(
      ["Product", "Units", "Volume", "Stock lasts"],
      lines.map((l) => [l.product, count(l.units), `${l.cubicMetres.toFixed(1)} m³`, `${l.daysLeft} days`]),
    )}\n\n${left.length ? `Left out: ${left.map((l) => `${l.product} (${l.reason.toLowerCase()})`).join(", ")}.\n\n` : ""}Waiting for a person to approve.`,
    data: {
      size,
      full: agorot(used / holds),
      freightPerCubicMetre: Math.round(freight / used),
      orderWithin,
      lines,
      left,
      needsApproval: true,
    },
    sources: [
      {
        system: "Scout",
        record: lines[0]!.product,
        says: `${count(catalogue[lines[0]!.product].inStock)} in stock, ${leadDays} days to arrive`,
      },
      { system: "Field", record: "orders", says: `${soldPerDay(lines[0]!.product).toFixed(1)} ${lines[0]!.product} sold a day` },
      ...recurring().map((i) => ({ system: "Care", record: i.product, says: `${i.problem}, ${i.tickets} tickets` })),
    ],
  } satisfies Answer<Record<string, unknown>>;
}
