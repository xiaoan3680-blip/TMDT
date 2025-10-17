# 🧭 BẢNG TRIỂN KHAI **TMDT** (One‑Page)

**Brand**: TMDT · **Tagline**: *Kết nối bạn đến ưu đãi tốt nhất*  
**Tech**: Next.js 14, React 18, Tailwind, TypeScript, Edge redirect, Render blueprint

---

## 1) Tóm tắt
| Hạng mục | Giá trị |
|---|---|
| Nền tảng | TMDT (UI cao cấp, danh mục đa dạng, ảnh rõ nét) |
| SEO | metadataBase theo `NEXT_PUBLIC_SITE_URL`, OG, robots, sitemap |
| Ảnh | `SafeImage` (fallback + unoptimized host lạ), `images.remotePatterns` mở rộng |
| Admin | `/admin` (login CSRF), `/admin/products`, `/admin/home` |
| Affiliate | `/go/[slug]?retailer=...` (Edge) · Passthrough UTM · Auto `aff_sub/sub_id` |
| Dữ liệu | `data.seed` → copy sang `data` lần đầu · Persisted trên Render |
| Deploy | `render.yaml` (service: `tmdt-web`, Node 20.15.1, Persistent Disk) |

---

## 2) ENV
| KEY | Mô tả | Ví dụ | Bắt buộc |
|---|---|---|:--:|
| `ADMIN_PASSWORD` | Mật khẩu vào **/admin** | `m@t-kh4u-M@nh` | ✅ |
| `NEXT_PUBLIC_SITE_URL` | Origin cho OG/robots/sitemap | `https://tmdt.onrender.com` | ✅ |
| `NEXT_PUBLIC_GA_ID` | GA4 (nếu dùng) | `G-XXXXXXX` | ⛔ |

---

## 3) Scripts
| Lệnh | Mô tả |
|---|---|
| `npm run dev` | Dev server `http://localhost:3000` |
| `npm run build` | Build production |
| `npm run start` | Start production (có seed data nếu thiếu) |

---

## 4) Routes
| Route | Mục đích |
|---|---|
| `/` | Trang chủ (Hero + Featured) |
| `/search?q=..` | Tìm kiếm |
| `/categories` | Toàn bộ danh mục |
| `/c/[slug]` | Trang danh mục |
| `/p/[slug]` | Chi tiết sản phẩm |
| `/go/[slug]?retailer=..` | Redirect affiliate (Edge) |
| `/privacy` | Quyền riêng tư |
| `/admin` | Dashboard (login) |
| `/admin/products` | Quản lý sản phẩm |
| `/admin/home` | Sửa Hero + Featured |
| `/robots.txt` | Robots tự sinh |
| `/sitemap.xml` | Sitemap động |

---

## 5) Render blueprint
```yaml
services:
  - type: web
    name: tmdt-web
    runtime: node
    plan: starter
    buildCommand: npm install && npm run build
    startCommand: npm run start
    envVars:
      - key: NODE_VERSION
        value: 20.15.1
      - key: ADMIN_PASSWORD
        sync: false
      - key: NEXT_PUBLIC_GA_ID
        sync: false
      - key: NEXT_PUBLIC_SITE_URL
        sync: false
    disk:
      name: data
      mountPath: /opt/render/project/src/data
      sizeGB: 1
```

---

## 6) Cấu trúc rút gọn
```text
app/ (pages, admin, go/edge)
components/ (Header, SafeImage, ProductCard, OfferTable, StickyBuyBar)
lib/ (brand, products, categories, home, format, cache, csrf)
public/ (logo.svg, fallback-image.svg)
data/, data.seed/ (seed -> persistent disk)
docs/ (cover, screenshots, PR desc)
render.yaml, middleware.ts
```

---

## 7) Checklist
- [ ] Đặt `ADMIN_PASSWORD` mạnh
- [ ] Sửa affiliate id trong `data/products.json`
- [ ] Cập nhật `NEXT_PUBLIC_SITE_URL`
- [ ] Kiểm tra ảnh & `/go/[slug]`
- [ ] Mở `/sitemap.xml` & `/robots.txt` xác nhận chuẩn
