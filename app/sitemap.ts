import type { MetadataRoute } from "next";
import { allProducts } from "@/lib/products";
import { categoriesDetailed } from "@/lib/categories";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";
  const products = (await allProducts()).map(p => ({ url: `${base}/p/${p.slug}`, lastModified: new Date().toISOString(), changeFrequency: "weekly" as const, priority: 0.7 }));
  const cats = (await categoriesDetailed()).map(c => ({ url: `${base}/c/${c.slug}`, lastModified: new Date().toISOString(), changeFrequency: "weekly" as const, priority: 0.5 }));
  return [{ url: base, lastModified: new Date().toISOString(), changeFrequency: "daily", priority: 1 }, ...cats, ...products];
}
