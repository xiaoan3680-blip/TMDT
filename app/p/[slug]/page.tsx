import SafeImage from "@/components/SafeImage";
import { findBySlug } from "@/lib/products";
import OfferTable from "@/components/OfferTable";
import StickyBuyBar from "@/components/StickyBuyBar";

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props) {
  const p = await findBySlug(params.slug);
  if (!p) return { title: "Sản phẩm không tồn tại" };
  const title = `${p.name} - So sánh giá & ưu đãi`;
  const description = p.description;
  const url = `${process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"}/p/${p.slug}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, images: [{ url: p.image }], type: "product" } };
}

export default async function ProductPage({ params }: Props) {
  const p = await findBySlug(params.slug);
  if (!p) { return <div className="container py-16"><h1 className="text-xl font-semibold">Không tìm thấy sản phẩm.</h1></div>; }

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    image: [p.image],
    description: p.description,
    aggregateRating: { "@type": "AggregateRating", ratingValue: p.rating.toString(), reviewCount: p.review_count.toString() },
    offers: p.offers.map(o => ({ "@type": "Offer", priceCurrency: o.currency, price: o.price.toString(), url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"}/go/${p.slug}?retailer=${encodeURIComponent(o.retailer)}`, availability: "https://schema.org/InStock" }))
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
          <SafeImage src={p.image} alt={p.name} fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
      </div>
      <div className="lg:col-span-5">
        <h1 className="text-2xl font-bold">{p.name}</h1>
        <p className="mt-2 text-gray-700">{p.description}</p>
        <p className="mt-2 text-sm text-gray-600">⭐ {p.rating} ({p.review_count} đánh giá)</p>

        <div className="mt-6">
          <h2 className="mb-2 text-lg font-semibold">So sánh giá</h2>
          <OfferTable offers={p.offers} productSlug={p.slug} />
        </div>

        <div className="mt-6 rounded-md bg-gray-50 p-4 text-sm text-gray-600">
          <p><strong>Tiết lộ liên kết:</strong> Một số liên kết là liên kết tiếp thị. Chúng tôi có thể nhận hoa hồng khi bạn mua qua liên kết, không ảnh hưởng tới giá bạn trả.</p>
        </div>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context":"https://schema.org", "@type":"BreadcrumbList",
        "itemListElement":[
          {"@type":"ListItem","position":1,"name":"Trang chủ","item":process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"},
          {"@type":"ListItem","position":2,"name":p.category || "Sản phẩm","item":process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"},
          {"@type":"ListItem","position":3,"name":p.name,"item":`${process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"}/p/${p.slug}`}
        ]}) }} />
      <StickyBuyBar slug={p.slug} offers={p.offers} />
    </div>
  );
}
