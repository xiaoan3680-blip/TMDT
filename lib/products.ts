import fs from "fs/promises";
import path from "path";
import { cacheByTag, revalidateTag } from "@/lib/cache";
import { z } from "zod";

export const OfferSchema = z.object({
  retailer: z.string().min(1),
  price: z.number().nonnegative(),
  currency: z.string().min(1),
  affiliate_url: z.string().url(),
  last_updated: z.string().optional().default(""),
});
export type Offer = z.infer<typeof OfferSchema>;

export const ProductSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1),
  description: z.string().min(1),
  category: z.string().min(1),
  tags: z.array(z.string()).optional().default([]),
  image: z.string().url(),
  images: z.array(z.string().url()).optional().default([]),
  rating: z.number().min(0).max(5).default(4.5),
  review_count: z.number().int().nonnegative().default(0),
  offers: z.array(OfferSchema).default([]),
  status: z.enum(["published", "draft"]).optional().default("published"),
});
export type Product = z.infer<typeof ProductSchema>;

type DBShape = { products: Product[] };
const DB_PATH = path.join(process.cwd(), "data", "products.json");

async function readRaw(): Promise<DBShape> {
  const raw = await fs.readFile(DB_PATH, "utf8");
  const parsed = JSON.parse(raw);
  const products = (parsed?.products ?? []).map((p: any) => ProductSchema.parse(p));
  return { products };
}
const readCached = cacheByTag(["products-db"], ["products"], readRaw);

export async function allProducts(): Promise<Product[]> { return (await readCached()).products; }
export async function publishedProducts(): Promise<Product[]> { return (await allProducts()).filter(p => p.status === "published"); }
export async function findBySlug(slug: string): Promise<Product | undefined> { return (await allProducts()).find(p => p.slug === slug); }
export async function categories(): Promise<string[]> { return Array.from(new Set((await allProducts()).map(p => p.category))); }
export function cheapestOffer(offers: Offer[] | undefined) { if (!offers?.length) return null; return offers.reduce((m,c)=>c.price<m.price?c:m, offers[0]); }
async function writeDB(db: DBShape) { await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2), "utf8"); revalidateTag("products"); }
export async function upsertProduct(input: Product) { const db = await readRaw(); const idx = db.products.findIndex(p=>p.slug===input.slug); if (idx>=0) db.products[idx]=input; else db.products.push(input); await writeDB(db); return input; }
export async function deleteProduct(slug: string) { const db = await readRaw(); const before = db.products.length; db.products = db.products.filter(p=>p.slug!==slug); await writeDB(db); return before!==db.products.length; }
export { DB_PATH };
