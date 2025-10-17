import { requireAdmin } from "./guard";
import { allProducts } from "@/lib/products";

export default async function AdminDashboard() {
  requireAdmin();
  const products = await allProducts();
  const published = products.filter(p => (p.status ?? "published") === "published").length;
  const drafts = products.length - published;
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="card"><div className="text-sm text-gray-500">Tổng sản phẩm</div><div className="text-2xl font-bold">{products.length}</div></div>
        <div className="card"><div className="text-sm text-gray-500">Đang hiển thị</div><div className="text-2xl font-bold">{published}</div></div>
        <div className="card"><div className="text-sm text-gray-500">Bản nháp</div><div className="text-2xl font-bold">{drafts}</div></div>
      </div>
      <div className="card">
        <h2 className="text-lg font-semibold">Tác vụ nhanh</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <a className="btn btn-primary" href="/admin/products/new">+ Thêm sản phẩm</a>
          <a className="btn btn-outline" href="/admin/products">Quản lý sản phẩm</a>
          <a className="btn btn-outline" href="/admin/home">Sửa trang chủ</a>
        </div>
      </div>
    </div>
  );
}
