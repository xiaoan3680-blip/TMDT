import ProductCard from "@/components/ProductCard";
import { publishedProducts } from "@/lib/products";
import { readHome } from "@/lib/home";
import { categoriesDetailed } from "@/lib/categories";
import Link from "next/link";
import { BRAND } from "@/lib/brand";

export default async function HomePage() {
  const cfg = await readHome();
  const products = await publishedProducts();
  const featured = cfg.featured_slugs?.length ? products.filter(p => cfg.featured_slugs.includes(p.slug)) : products.slice(0, 9);
  const cats = (await categoriesDetailed()).slice(0, 10);

  return (
    <div className="space-y-12">
      <section className="overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-50 via-white to-pink-50 p-8">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight">{cfg.hero_title || BRAND.tagline}</h1>
          {cfg.hero_subtitle && <p className="mt-2 text-gray-600">{cfg.hero_subtitle}</p>}
          <div className="mt-4 flex flex-wrap gap-2">
            {cats.map(c => (
              <Link key={c.slug} href={`/c/${c.slug}`} className="rounded-full border px-3 py-1.5 text-sm hover:bg-white">{c.name}</Link>
            ))}
            <Link href="/categories" className="rounded-full bg-black px-3 py-1.5 text-sm text-white hover:bg-gray-800">Xem tất cả</Link>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Sản phẩm nổi bật</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  );
}
