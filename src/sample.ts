/**
 * An invented outdoor retailer. No store, person, supplier, order or number
 * here belongs to a real business, and nothing is read from anywhere else.
 */

export const regions = ["North", "Centre", "South"] as const;
export type Region = (typeof regions)[number];

export type Store = {
  name: string;
  region: Region;
  /** Longitude and latitude of the town. */
  at: readonly [number, number];
  /** Against the average store, which is 1. */
  sales: number;
  daysSinceVisit: number;
};

export const stores: readonly Store[] = [
  { name: "Haifa", region: "North", at: [34.99, 32.8], sales: 1.38, daysSinceVisit: 6 },
  { name: "Nahariya", region: "North", at: [35.1, 33.0], sales: 1.04, daysSinceVisit: 12 },
  { name: "Karmiel", region: "North", at: [35.29, 32.91], sales: 0.92, daysSinceVisit: 9 },
  { name: "Tiberias", region: "North", at: [35.53, 32.79], sales: 0.94, daysSinceVisit: 14 },
  { name: "Afula", region: "North", at: [35.29, 32.61], sales: 0.88, daysSinceVisit: 33 },
  { name: "Tel Aviv", region: "Centre", at: [34.78, 32.07], sales: 1.64, daysSinceVisit: 3 },
  { name: "Netanya", region: "Centre", at: [34.86, 32.33], sales: 1.12, daysSinceVisit: 10 },
  { name: "Rishon", region: "Centre", at: [34.8, 31.97], sales: 1.21, daysSinceVisit: 8 },
  { name: "Rehovot", region: "Centre", at: [34.81, 31.89], sales: 1.06, daysSinceVisit: 11 },
  { name: "Ashdod", region: "Centre", at: [34.65, 31.8], sales: 0.62, daysSinceVisit: 19 },
  { name: "Jerusalem", region: "South", at: [35.21, 31.77], sales: 1.42, daysSinceVisit: 5 },
  { name: "Beit Shemesh", region: "South", at: [34.99, 31.75], sales: 0.9, daysSinceVisit: 13 },
  { name: "Kiryat Gat", region: "South", at: [34.77, 31.61], sales: 0.84, daysSinceVisit: 16 },
  { name: "Be'er Sheva", region: "South", at: [34.79, 31.25], sales: 0.58, daysSinceVisit: 22 },
];

export const people = [
  { name: "Noa", region: "Centre" },
  { name: "Daniel", region: "North" },
  { name: "Yael", region: "South" },
] as const satisfies readonly { name: string; region: Region }[];

export const products = ["tent", "lantern", "sleeping bag"] as const;
export type Product = (typeof products)[number];

/** Tents on the shelf. Stores that are not listed do not carry them. */
export const tentStock: Readonly<Record<string, number>> = {
  "Tel Aviv": 12,
  Haifa: 5,
  Jerusalem: 0,
};

export const lantern = { inStock: 2_850, soldPerDay: 95, usualOrder: 2_400 } as const;

/** Prices in shekels. Freight is for the whole shipment, whatever its size. */
export const suppliers = [
  { name: "Supplier 07", unit: 43.9, freight: 12_480, days: 21 },
  { name: "Supplier 19", unit: 42.1, freight: 14_160, days: 24 },
  { name: "Supplier 31", unit: 38.6, freight: 28_080, days: 35 },
] as const;
export const dutyRate = 0.1;

export const orders: Readonly<Record<string, { status: string; reply: string }>> = {
  "4821": {
    status: "Out for delivery",
    reply: "It's on its way. It will be with you by 16:00 today.",
  },
  "4833": {
    status: "Being packed",
    reply: "We're packing it now. It leaves the warehouse tomorrow.",
  },
  "4790": { status: "Delivered", reply: "It was delivered yesterday at 14:20." },
};

export const policy = {
  returns: { section: "Returns, section 1", says: "Unused items, within 30 days" },
  damage: { section: "Returns, section 2", says: "Damage and refunds: a person decides" },
} as const;

export const customers = 18_400;
/** Of the people who own the first, how many are likely to want the second. */
export const audiences: readonly {
  owns: Product;
  offer: Product;
  owners: number;
  recentlyActive: number;
  ready: number;
}[] = [
  { owns: "tent", offer: "lantern", owners: 2_150, recentlyActive: 1_320, ready: 941 },
  { owns: "tent", offer: "sleeping bag", owners: 2_150, recentlyActive: 1_320, ready: 604 },
  { owns: "sleeping bag", offer: "tent", owners: 3_480, recentlyActive: 1_905, ready: 388 },
  { owns: "lantern", offer: "tent", owners: 1_270, recentlyActive: 730, ready: 215 },
];
