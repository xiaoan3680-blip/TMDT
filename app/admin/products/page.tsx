import Link from "next/link";
import { requireAdmin } from "../guard";
import { allProducts, deleteProduct } from "@/lib/products";

async function DeleteButton({ slug }: { slug: string }) {
  async function action() {
    "use server";
    const { verifyCSRF } = await import("@/lib/csrf");
    requireAdmin();
    await deleteProduct(slug);
  }
  return (<form action={action}><button className="text-red-600" type="submit">Xoá</button></form>);
}

export default async function ProductsList() {
  requireAdmin();
  const products = await allProducts();
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Sản phẩm</h1>
        <Link href="/admin/products/new" className="btn btn-primary">+ Thêm sản phẩm</Link>
      </div>
      <div className="overflow-x-auto rounded-md border">
        <table className="min-w-full divide-y">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left text-xs font-medium uppercase">Tên</th>
              <th className="px-4 py-2 text-left text-xs font-medium uppercase">Slug</th>
              <th className="px-4 py-2 text-left text-xs font-medium uppercase">Danh mục</th>
              <th className="px-4 py-2 text-left text-xs font-medium uppercase">Trạng thái</th>
              <th className="px-4 py-2"></th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {products.map(p => (
              <tr key={p.id}>
                <td className="px-4 py-2">{p.name}</td>
                <td className="px-4 py-2 text-sm text-gray-600">{p.slug}</td>
                <td className="px-4 py-2">{p.category}</td>
                <td className="px-4 py-2">{p.status ?? "published"}</td>
                <td className="px-4 py-2 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <Link className="text-blue-600" href={`/admin/products/${p.slug}/edit`}>Sửa</Link>
                    <DeleteButton slug={p.slug} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
