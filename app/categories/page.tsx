import Link from "next/link";
import { categoriesDetailed } from "@/lib/categories";
import SafeImage from "@/components/SafeImage";

export const metadata = { title: "Tất cả danh mục" };

export default async function CategoriesPage() {
  const categories = await categoriesDetailed();
  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 p-8">
        <h1 className="text-2xl font-bold">Danh mục sản phẩm</h1>
        <p className="mt-1 text-gray-600">Khám phá những ngành hàng nổi bật — nội dung cập nhật liên tục.</p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map(c => (
          <Link key={c.slug} href={`/c/${c.slug}`} className="group overflow-hidden rounded-xl border bg-white shadow-sm">
            <div className="relative aspect-[16/9] w-full">
              <SafeImage src={c.image} alt={c.name} fill className="object-cover transition-transform group-hover:scale-[1.03]" sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold">{c.name}</h3>
                <span className="text-xs text-gray-500">{c.count} sp</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
