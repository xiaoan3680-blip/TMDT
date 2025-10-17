import { Product } from "@/lib/products";
import { CSRFInput } from "@/lib/csrf";

export function ProductForm({ product, action, submitLabel }: { product?: Partial<Product>, action: (formData: FormData) => Promise<void>, submitLabel: string }) {
  const p = product || {};
  const offers = Array.isArray(p.offers) ? p.offers : [{ retailer: "", price: 0, currency: "VND", affiliate_url: "", last_updated: "" }];
  return (
    <form action={action} className="space-y-4">
      <CSRFInput />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div><label className="block text-sm font-medium">Tên sản phẩm</label><input name="name" defaultValue={p.name || ""} required className="mt-1 w-full rounded-md border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Slug</label><input name="slug" defaultValue={p.slug || ""} placeholder="auto từ tên nếu để trống" className="mt-1 w-full rounded-md border px-3 py-2" /></div>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div><label className="block text-sm font-medium">Danh mục</label><input name="category" defaultValue={p.category || ""} required className="mt-1 w-full rounded-md border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Ảnh (URL)</label><input name="image" defaultValue={p.image || ""} required className="mt-1 w-full rounded-md border px-3 py-2" /></div>
      </div>
      <div><label className="block text-sm font-medium">Mô tả</label><textarea name="description" defaultValue={p.description || ""} required rows={3} className="mt-1 w-full rounded-md border px-3 py-2" /></div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div><label className="block text-sm font-medium">Rating</label><input type="number" step="0.1" min="0" max="5" name="rating" defaultValue={p.rating ?? 4.5} className="mt-1 w-full rounded-md border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Số đánh giá</label><input type="number" name="review_count" defaultValue={p.review_count ?? 0} className="mt-1 w-full rounded-md border px-3 py-2" /></div>
        <div><label className="block text-sm font-medium">Trạng thái</label><select name="status" defaultValue={(p.status as any) || "published"} className="mt-1 w-full rounded-md border px-3 py-2"><option value="published">published</option><option value="draft">draft</option></select></div>
      </div>
      <fieldset className="mt-2">
        <legend className="text-sm font-semibold">Offers</legend>
        <div className="space-y-3">
          {offers.map((o: any, idx: number) => (
            <div key={idx} className="grid grid-cols-1 gap-3 md:grid-cols-5">
              <input name={`offers[${idx}][retailer]`} defaultValue={o.retailer || ""} placeholder="Retailer" className="rounded-md border px-3 py-2" />
              <input type="number" step="0.01" name={`offers[${idx}][price]`} defaultValue={o.price ?? 0} placeholder="Giá" className="rounded-md border px-3 py-2" />
              <input name={`offers[${idx}][currency]`} defaultValue={o.currency || "VND"} placeholder="VND/USD" className="rounded-md border px-3 py-2" />
              <input name={`offers[${idx}][affiliate_url]`} defaultValue={o.affiliate_url || ""} placeholder="Affiliate URL" className="rounded-md border px-3 py-2" />
              <input name={`offers[${idx}][last_updated]`} defaultValue={o.last_updated || ""} placeholder="YYYY-MM-DD" className="rounded-md border px-3 py-2" />
            </div>
          ))}
        </div>
        <p className="mt-2 text-sm text-gray-500">Để nhanh: điền 1–3 dòng offer. (Có thể mở rộng thêm UI thêm/bớt hàng)</p>
      </fieldset>
      <button className="btn btn-primary" type="submit">{submitLabel}</button>
    </form>
  );
}
