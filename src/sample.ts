/**
 * An invented importer of kitchen and home goods. No product, supplier, shop,
 * person, order or number here belongs to a real business, and nothing is read
 * from anywhere else.
 */

export const products = [
  "vacuum flask",
  "enamel pot",
  "food boxes",
  "folding crate",
  "travel mug",
] as const;
export type Product = (typeof products)[number];

/** What a unit costs at the factory, takes up in a container and sells for to a shop. */
export const catalogue: Readonly<
  Record<Product, { supplier: string; dollars: number; litres: number; price: number; inStock: number }>
> = {
  "vacuum flask": { supplier: "Supplier 07", dollars: 4.1, litres: 2.6, price: 39.9, inStock: 2_900 },
  "enamel pot": { supplier: "Supplier 19", dollars: 6.8, litres: 9.5, price: 62, inStock: 2_150 },
  "food boxes": { supplier: "Supplier 19", dollars: 3.6, litres: 5.2, price: 27.9, inStock: 2_520 },
  "folding crate": { supplier: "Supplier 31", dollars: 2.9, litres: 7.5, price: 21.9, inStock: 2_050 },
  "travel mug": { supplier: "Supplier 07", dollars: 2.2, litres: 1.5, price: 15.9, inStock: 2_500 },
};

export const shekelsPerDollar = 3.7;
export const dutyRate = 0.12;
/** From placing an order until it is on the shelf. */
export const leadDays = 50;

/** Usable cubic metres, and the price in shekels of bringing one in. */
export const containers = {
  "20ft": { holds: 30, freight: 17_000 },
  "40ft": { holds: 68, freight: 27_000 },
} as const;
export type Size = keyof typeof containers;

/** The last container to arrive. */
export const arrived: { id: string; size: Size; daysAgo: number; units: Readonly<Record<Product, number>> } = {
  id: "C-118",
  size: "40ft",
  daysAgo: 2,
  units: {
    "vacuum flask": 2_400,
    "enamel pot": 2_000,
    "food boxes": 2_400,
    "folding crate": 2_000,
    "travel mug": 2_400,
  },
};

export const agents = [
  { name: "Noa", region: "Centre" },
  { name: "Daniel", region: "North" },
  { name: "Yael", region: "South" },
] as const;
export type Agent = (typeof agents)[number]["name"];
export const regions = ["North", "Centre", "South"] as const;
export type Region = (typeof regions)[number];

export type Point = {
  name: string;
  region: Region;
  kind: "kitchen" | "home" | "market" | "gift";
  /** Longitude and latitude of the town. */
  at: readonly [number, number];
  /** Shekels a month: what it buys, the share of that left after the goods, and what serving it costs. */
  sales: number;
  margin: number;
  toServe: number;
  /** Days between its orders, and since the last one. */
  usualGap: number;
  lastOrder: number;
  /** Units a month. A product that is missing is not sold there. */
  buys: Readonly<Partial<Record<Product, number>>>;
};

const point = (
  name: string,
  region: Region,
  kind: Point["kind"],
  at: Point["at"],
  [sales, margin, toServe]: readonly [number, number, number],
  [usualGap, lastOrder]: readonly [number, number],
  buys: Point["buys"],
): Point => ({ name, region, kind, at, sales, margin, toServe, usualGap, lastOrder, buys });

export const points: readonly Point[] = [
  point("Tel Aviv", "Centre", "market", [34.78, 32.07], [48_000, 0.24, 7_900], [7, 4], { "vacuum flask": 240, "travel mug": 440, "folding crate": 160 }),
  point("Haifa", "North", "kitchen", [34.99, 32.8], [31_000, 0.38, 2_900], [10, 6], { "enamel pot": 168, "food boxes": 240, "vacuum flask": 140 }),
  point("Jerusalem", "South", "kitchen", [35.21, 31.77], [27_500, 0.37, 3_100], [10, 8], { "enamel pot": 144, "food boxes": 192 }),
  point("Rishon", "Centre", "home", [34.8, 31.97], [24_000, 0.33, 2_600], [10, 9], { "folding crate": 220, "food boxes": 160, "enamel pot": 60 }),
  point("Netanya", "Centre", "kitchen", [34.86, 32.33], [22_000, 0.36, 2_200], [12, 10], { "food boxes": 176, "vacuum flask": 120 }),
  point("Be'er Sheva", "South", "kitchen", [34.79, 31.25], [21_000, 0.36, 2_600], [10, 27], { "enamel pot": 120 }),
  point("Ashdod", "Centre", "kitchen", [34.65, 31.8], [19_000, 0.35, 2_100], [12, 31], { "enamel pot": 88, "food boxes": 120 }),
  point("Rehovot", "Centre", "home", [34.81, 31.89], [18_500, 0.34, 1_900], [12, 11], { "folding crate": 120, "food boxes": 100 }),
  point("Nahariya", "North", "kitchen", [35.1, 33.0], [14_500, 0.36, 2_000], [14, 12], { "vacuum flask": 88, "food boxes": 80 }),
  point("Beit Shemesh", "South", "home", [34.99, 31.75], [14_000, 0.34, 1_700], [14, 12], { "folding crate": 96, "food boxes": 88 }),
  point("Tiberias", "North", "gift", [35.53, 32.79], [13_000, 0.35, 2_100], [14, 13], { "travel mug": 180, "vacuum flask": 80 }),
  point("Karmiel", "North", "home", [35.29, 32.91], [12_500, 0.33, 1_800], [14, 9], { "folding crate": 112, "enamel pot": 32 }),
  point("Afula", "North", "market", [35.29, 32.61], [11_000, 0.26, 2_500], [14, 11], { "folding crate": 80, "travel mug": 120 }),
  point("Kiryat Gat", "South", "home", [34.77, 31.61], [10_500, 0.32, 1_600], [14, 13], { "folding crate": 72 }),
];

/** Service tickets a week for each problem, over eight weeks, and the container most of them trace to. */
export const issues: readonly {
  product: Product;
  problem: string;
  weeks: readonly number[];
  from: string;
}[] = [
  { product: "vacuum flask", problem: "The lid leaks", weeks: [1, 2, 1, 2, 3, 5, 7, 8], from: "C-104" },
  { product: "food boxes", problem: "A clip broke", weeks: [1, 1, 2, 1, 1, 2, 1, 1], from: "C-104" },
  { product: "enamel pot", problem: "Arrived chipped", weeks: [1, 1, 0, 1, 1, 0, 1, 1], from: "C-109" },
  { product: "travel mug", problem: "The wrong colour came", weeks: [0, 1, 1, 0, 1, 0, 1, 0], from: "C-109" },
];

export const orders: Readonly<Record<string, { product: Product; status: string; reply: string }>> = {
  "4821": {
    product: "enamel pot",
    status: "Out for delivery",
    reply: "It's on its way. It will be with you by 16:00 today.",
  },
  "4833": {
    product: "food boxes",
    status: "Being packed",
    reply: "We're packing it now. It leaves the warehouse tomorrow.",
  },
  "4790": { product: "vacuum flask", status: "Delivered", reply: "It was delivered yesterday at 14:20." },
};

export const policy = {
  returns: { section: "Returns, section 1", says: "Unused items, within 30 days" },
  damage: { section: "Returns, section 2", says: "Faults and refunds: a person decides" },
} as const;
