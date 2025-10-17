# feat(brand): TMDT premium UI (Next.js 14 + admin + Render blueprint)

## Tổng quan
- Đổi thương hiệu dự án sang **TMDT** (logo, metadata, OG).
- Bổ sung **README** tối ưu SEO + **docs** (cover, screenshot).
- Thêm tài liệu **One‑Page**: `docs/TMDT-BANG-TRIEN-KHAI.md` (ENV, routes, Render).

## Điểm chính
- UI cao cấp: header sticky, mega menu danh mục, hero gradient, card sản phẩm.
- Ảnh rõ nét: `SafeImage` (fallback + unoptimized host lạ), `images.remotePatterns` mở rộng.
- Admin: đăng nhập `/admin` (CSRF), CRUD sản phẩm, chỉnh trang chủ `/admin/home`.
- Affiliate redirect `/go/[slug]` (Edge): passthrough UTM, tự thêm `aff_sub/sub_id`.
- Render blueprint: `render.yaml` (service: `tmdt-web`) + Persistent Disk.

## Cách chạy local
```bash
cp .env.example .env
# Sửa:
# ADMIN_PASSWORD=mat-khau-manh
# NEXT_PUBLIC_SITE_URL=http://localhost:3000
npm i
npm run dev
# http://localhost:3000  | Admin: /admin
```

## Deploy Render
- Render → Blueprints → New from Blueprint → chọn repo.
- ENV: `ADMIN_PASSWORD`, `NEXT_PUBLIC_SITE_URL`, (tuỳ) `NEXT_PUBLIC_GA_ID`.
- Mở site và đăng nhập **/admin**.

## Ảnh minh hoạ
![Cover](docs/cover.svg)
![Trang chủ](docs/screenshot-home.svg)
![Admin](docs/screenshot-admin.svg)

## Checklist
- [ ] Thay `YOUR_ID`/`YOUR_TAG` trong `data/products.json` (affiliate).
- [ ] Điền `NEXT_PUBLIC_SITE_URL` đúng domain.
- [ ] Đặt `ADMIN_PASSWORD` mạnh.
- [ ] Kiểm tra `/sitemap.xml` và `/robots.txt`.
- [ ] Test `/go/[slug]` với UTM.
