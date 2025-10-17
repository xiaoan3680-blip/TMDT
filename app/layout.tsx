import type { Metadata } from "next";
import "./globals.css";
import GA from "@/components/GA";
import Header from "@/components/Header";
import { Plus_Jakarta_Sans } from "next/font/google";
import { BRAND } from "@/lib/brand";

const fontSans = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"),
  title: { default: `${BRAND.name} | Nền tảng tiếp thị liên kết đa kênh`, template: `%s · ${BRAND.name}` },
  description: "Nền tảng so sánh giá & điều hướng liên kết đa sàn, tối ưu SEO và tracking.",
  robots: { index: true, follow: true },
  openGraph: {
    title: `${BRAND.name} — Tiếp thị liên kết đa kênh`,
    description: "Tối ưu SEO, tracking, so sánh giá và điều hướng link liên kết.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
    siteName: BRAND.name, locale: "vi_VN", type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className={fontSans.className}>
        {process.env.NEXT_PUBLIC_GA_ID ? <GA /> : null}
        <Header />
        <main className="container py-8">{children}</main>
        <footer className="border-t">
          <div className="container py-8 text-sm text-gray-500">
            <p>© {new Date().getFullYear()} {BRAND.name}. Bài viết có thể chứa link tiếp thị: khi bạn mua qua link, chúng tôi có thể nhận hoa hồng.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
