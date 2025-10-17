import Link from "next/link";
import { cookies } from "next/headers";
import type { Metadata } from "next";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const token = cookies().get("admin")?.value;
  const logged = token === "ok";
  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="container flex h-14 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="font-semibold">TMDT</Link>
            <span className="text-gray-400">/</span>
            <Link href="/admin" className="muted">Admin</Link>
          </div>
          <nav className="flex items-center gap-4 text-sm">
            {logged && (<>
              <Link href="/admin" className="muted">Dashboard</Link>
              <Link href="/admin/products" className="muted">Sản phẩm</Link>
              <Link href="/admin/home" className="muted">Trang chủ</Link>
              <a className="text-red-600" href="/admin/logout">Đăng xuất</a>
            </>)}
          </nav>
        </div>
      </header>
      <main className="container py-6">{children}</main>
    </div>
  );
}
