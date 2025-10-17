import { allProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
export const metadata = { title: "Tìm kiếm" };
export default async function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const q = (searchParams?.q || "").toLowerCase().trim();
  const all = await allProducts();
  const results = q ? all.filter(p => [p.name, p.description, p.category, ...(p.tags||[])].join(" ").toLowerCase().includes(q) && (p.status ?? "published") === "published") : [];
  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-gray-50 p-6">
        <h1 className="text-2xl font-bold">Tìm kiếm</h1>
        <p className="mt-1 text-gray-600">Kết quả cho: <strong>{q || "—"}</strong> · {results.length} sản phẩm</p>
      </div>
      {q ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {results.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <p className="text-gray-600">Nhập từ khóa vào ô tìm kiếm ở phần đầu trang.</p>
      )}
    </div>
  );
}
