import { requireAdmin } from "../guard";
import { readHome, writeHome } from "@/lib/home";
import { allProducts } from "@/lib/products";
import { CSRFInput, verifyCSRF } from "@/lib/csrf";

export default async function HomeEditor() {
  requireAdmin();
  const cfg = await readHome();
  const products = await allProducts();
  async function action(formData: FormData) {
    "use server";
    const csrf = (formData.get("_csrf")||"").toString();
    if (!verifyCSRF(csrf)) { throw new Error("CSRF_INVALID"); }
    requireAdmin();
    const hero_title = (formData.get("hero_title")||"").toString();
    const hero_subtitle = (formData.get("hero_subtitle")||"").toString();
    const featured_slugs = (formData.getAll("featured_slugs")||[]).map(v=>v.toString());
    await writeHome({ hero_title, hero_subtitle, featured_slugs });
  }
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Trang chủ</h1>
      <form action={action} className="card space-y-4">
        <CSRFInput />
        <div>
          <label className="block text-sm font-medium">Tiêu đề Hero</label>
          <input name="hero_title" defaultValue={cfg.hero_title} className="mt-1 w-full rounded-md border px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">Phụ đề Hero</label>
          <input name="hero_subtitle" defaultValue={cfg.hero_subtitle||""} className="mt-1 w-full rounded-md border px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">Sản phẩm nổi bật</label>
          <div className="mt-2 grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3">
            {products.map(p => (
              <label key={p.slug} className="flex items-center gap-2 rounded-md border p-2">
                <input type="checkbox" name="featured_slugs" value={p.slug} defaultChecked={cfg.featured_slugs.includes(p.slug)} />
                <span className="text-sm">{p.name}</span>
              </label>
            ))}
          </div>
        </div>
        <button className="btn btn-primary" type="submit">Lưu</button>
      </form>
    </div>
  );
}
