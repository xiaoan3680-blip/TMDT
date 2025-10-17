import { allProducts } from "@/lib/products";
import { categoriesDetailed } from "@/lib/categories";
import ProductCard from "@/components/ProductCard";
import { notFound } from "next/navigation";

function toSlug(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const cats = await categoriesDetailed();
  const c = cats.find(x => x.slug === params.slug);
  if (!c) return { title: "Danh mục" };
  return { title: `${c.name} — Danh mục sản phẩm` };
}

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const all = await allProducts();
  const products = all.filter(p => toSlug(p.category) === params.slug && (p.status ?? "published") === "published");
  if (!products.length) return notFound();
  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-gray-50 p-6">
        <h1 className="text-2xl font-bold">Danh mục: {products[0].category}</h1>
        <p className="mt-1 text-gray-600">{products.length} sản phẩm</p>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
