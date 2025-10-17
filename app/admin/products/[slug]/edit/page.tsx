import { requireAdmin } from "../../../guard";
import { ProductForm } from "../../_form";
import { findBySlug, upsertProduct } from "@/lib/products";
import { slugify } from "@/lib/format";
import { redirect, notFound } from "next/navigation";

type Props = { params: { slug: string } };

export default async function EditProductPage({ params }: Props) {
  requireAdmin();
  const p = await findBySlug(params.slug);
  if (!p) return notFound();

  async function action(formData: FormData) {
    "use server";
    const csrf = (formData.get("_csrf")||"").toString();
    const { verifyCSRF } = await import("@/lib/csrf");
    if (!verifyCSRF(csrf)) { throw new Error("CSRF_INVALID"); }
    requireAdmin();
    const name = (formData.get("name") || "").toString().trim();
    let slug = (formData.get("slug") || "").toString().trim();
    const description = (formData.get("description") || "").toString();
    const category = (formData.get("category") || "").toString();
    const image = (formData.get("image") || "").toString();
    const rating = parseFloat((formData.get("rating") || "0").toString()) || 0;
    const review_count = parseInt((formData.get("review_count") || "0").toString(), 10) || 0;
    const status = ((formData.get("status") || "published").toString() as "published" | "draft");
    if (!slug) slug = slugify(name);
    const offers: any[] = [];
    for (let i = 0; i < 10; i++) {
      const retailer = (formData.get(`offers[${i}][retailer]`) || "").toString().trim();
      const priceRaw = (formData.get(`offers[${i}][price]`) || "").toString().trim();
      const currency = (formData.get(`offers[${i}][currency]`) || "").toString().trim() || "VND";
      const affiliate_url = (formData.get(`offers[${i}][affiliate_url]`) || "").toString().trim();
      const last_updated = (formData.get(`offers[${i}][last_updated]`) || "").toString().trim();
      if (retailer && affiliate_url) { const price = priceRaw ? Number(priceRaw) : 0; offers.push({ retailer, price, currency, affiliate_url, last_updated }); }
    }
    await upsertProduct({ ...(p as any), slug, name, description, category, image, rating, review_count, offers, status } as any);
    redirect("/admin/products");
  }

  return (<div className="space-y-4"><h1 className="text-xl font-semibold">Sửa sản phẩm</h1><div className="card"><ProductForm product={p} action={action} submitLabel="Cập nhật" /></div></div>);
}
