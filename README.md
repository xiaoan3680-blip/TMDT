<p align="center">
  <img src="docs/cover.svg" alt="TMDT — Premium Affiliate UI" width="100%" />
</p>

<p align="center">
  <a href="https://img.shields.io/badge/Next.js-14-black"><img src="https://img.shields.io/badge/Next.js-14-black" alt="Next.js 14" /></a>
  <a href="https://img.shields.io/badge/TypeScript-5-3178C6"><img src="https://img.shields.io/badge/TypeScript-5-3178C6" alt="TypeScript 5" /></a>
  <a href="https://img.shields.io/badge/Tailwind-3-38B2AC"><img src="https://img.shields.io/badge/Tailwind-3-38B2AC" alt="Tailwind CSS 3" /></a>
  <a href="https://img.shields.io/badge/Render-Blueprint-46E3B7"><img src="https://img.shields.io/badge/Render-Blueprint-46E3B7" alt="Render Blueprint" /></a>
  <a href="https://img.shields.io/badge/Node-≥18.18-5FA04E"><img src="https://img.shields.io/badge/Node-≥18.18-5FA04E" alt="Node >=18.18" /></a>
</p>

# TMDT — Premium Affiliate UI (Next.js 14 + Admin + Render)

**TMDT** là starter tiếp thị liên kết đa sàn: **UI cao cấp**, **nhiều danh mục**, **ảnh rõ nét**, **SEO tối ưu**, **admin đầy đủ**, và **Render blueprint** sẵn dùng.

> 🔎 Xem **bảng triển khai one‑page**: [`docs/TMDT-BANG-TRIEN-KHAI.md`](docs/TMDT-BANG-TRIEN-KHAI.md)

## ✨ Tính năng chính
- Giao diện hiện đại: header sticky, mega menu danh mục, hero gradient, card sản phẩm mượt.
- Ảnh không lỗi: `SafeImage` (fallback + unoptimized với host lạ), `images.remotePatterns` mở rộng.
- Trang danh mục (`/categories`, `/c/[slug]`), tìm kiếm (`/search`), chi tiết sản phẩm (`/p/[slug]`).
- Bảng so sánh giá (**OfferTable**) + **StickyBuyBar**.
- Admin: đăng nhập `/admin` (CSRF), CRUD sản phẩm, chỉnh **Trang chủ** tại `/admin/home`.
- Affiliate redirect `/go/[slug]` (Edge) — passthrough UTM + thêm `aff_sub/sub_id`.
- SEO chuẩn: `metadataBase` theo `NEXT_PUBLIC_SITE_URL`, OG tags, `robots.txt`, `sitemap.xml`.
- Render‑ready: `render.yaml` + Persistent Disk để dữ liệu **không mất khi redeploy**.

## 🚀 Bắt đầu nhanh
```bash
cp .env.example .env
# Chỉnh ENV:
# ADMIN_PASSWORD=mat-khau-manh
# NEXT_PUBLIC_SITE_URL=http://localhost:3000
npm i
npm run dev
# http://localhost:3000  | Admin: /admin
```

## 🔧 Biến môi trường
- `ADMIN_PASSWORD` (bắt buộc): mật khẩu đăng nhập admin.
- `NEXT_PUBLIC_SITE_URL` (bắt buộc): base URL cho OG/robots/sitemap.
- `NEXT_PUBLIC_GA_ID` (tuỳ chọn): bật GA4 & event `affiliate_click`.

## 🗺️ Các tuyến nổi bật
- `/` trang chủ (Hero + Featured)
- `/search?q=...` tìm kiếm
- `/categories` & `/c/[slug]` danh mục
- `/p/[slug]` chi tiết sản phẩm
- `/go/[slug]` redirect affiliate (Edge)
- `/admin` quản trị (login), `/admin/products`, `/admin/home`
- `/robots.txt` & `/sitemap.xml` tự sinh theo ENV

## 🧩 Cấu trúc rút gọn
```text
app/ ... (pages, admin, go/edge)
components/ ... (Header, SafeImage, ProductCard, OfferTable, StickyBuyBar)
lib/ ... (brand, products, categories, home, format, cache, csrf)
data/, data.seed/ (seed -> persistent disk)
render.yaml, middleware.ts
docs/ (cover, screenshots, triển khai one‑page, PR desc)
```

## 📸 Ảnh minh hoạ
<p>
  <img src="docs/screenshot-home.svg" alt="TMDT - Trang chủ" />
  <img src="docs/screenshot-admin.svg" alt="TMDT - Admin" />
</p>

## ☁️ Deploy trên Render (Blueprint)
- Push repo lên GitHub → Render **Blueprints → New from Blueprint** → chọn repo.
- Điền ENV: `ADMIN_PASSWORD`, `NEXT_PUBLIC_SITE_URL` (và `NEXT_PUBLIC_GA_ID` nếu có).
- Lần chạy đầu seed dữ liệu mẫu → dữ liệu lưu trong **Persistent Disk**.

## ✅ Checklist trước khi public
- [ ] Thay `YOUR_ID` / `YOUR_TAG` trong `data/products.json` bằng affiliate thật
- [ ] Cập nhật `NEXT_PUBLIC_SITE_URL` đúng domain
- [ ] Đặt `ADMIN_PASSWORD` mạnh
- [ ] Kiểm tra ảnh & `/go/[slug]` với UTM
- [ ] Mở `/sitemap.xml` & `/robots.txt` để xác nhận chuẩn

---

> **Lưu ý giấy phép:** repo này **chưa kèm LICENSE**. Nếu bạn muốn mở nguồn, thêm tệp `LICENSE` (khuyến nghị MIT).

### Tài liệu & PR
- Bảng one‑page: [`docs/TMDT-BANG-TRIEN-KHAI.md`](docs/TMDT-BANG-TRIEN-KHAI.md)  
- Mẫu mô tả PR: [`docs/PR-DESCRIPTION.md`](docs/PR-DESCRIPTION.md)
