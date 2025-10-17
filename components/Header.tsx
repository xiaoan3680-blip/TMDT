import Link from "next/link";
import { categoriesDetailed } from "@/lib/categories";
import { BRAND } from "@/lib/brand";

export default async function Header() {
  const cats = await categoriesDetailed();
  const top = cats.slice(0, 8);
  return (
    <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur">
      <div className="container flex h-16 items-center gap-3">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <img src="/logo.svg" alt={BRAND.shortName} className="h-6 w-auto" />
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          <div className="group relative">
            <button className="text-sm text-gray-700 hover:text-gray-900">Danh mục</button>
            <div className="invisible absolute left-0 top-full z-50 mt-3 w-[720px] rounded-xl border bg-white p-4 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {top.map(c => (
                  <Link key={c.slug} href={`/c/${c.slug}`} className="rounded-md p-2 hover:bg-gray-50">
                    <div className="text-sm font-medium">{c.name}</div>
                    <div className="text-xs text-gray-500">{c.count} sản phẩm</div>
                  </Link>
                ))}
                <Link href="/categories" className="rounded-md p-2 hover:bg-gray-50">
                  <div className="text-sm font-medium">Xem tất cả</div>
                  <div className="text-xs text-gray-500">Tất cả danh mục</div>
                </Link>
              </div>
            </div>
          </div>
          <Link href="/categories" className="text-sm text-gray-700 hover:text-gray-900">Tất cả danh mục</Link>
          <a href="/privacy" className="text-sm text-gray-700 hover:text-gray-900">Quyền riêng tư</a>
        </nav>
        <form action="/search" className="ml-auto w-full max-w-md">
          <input name="q" placeholder="Tìm sản phẩm..." className="w-full rounded-md border px-3 py-2 text-sm" />
        </form>
        <div className="hidden items-center gap-3 md:flex">
          <a href="/admin" className="rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50">Admin</a>
        </div>
      </div>
    </header>
  );
}
