import SafeImage from "@/components/SafeImage";
import Link from "next/link";
import { cheapestOffer } from "@/lib/products";
import type { Product } from "@/lib/products";
import { formatCurrency } from "@/lib/format";

export default function ProductCard({ product }: { product: Product }) {
  const cheap = cheapestOffer(product.offers || []);
  return (
    <div className="card transition hover:shadow-md">
      <Link href={`/p/${product.slug}`}>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md">
          {cheap && (<span className="absolute left-2 top-2 rounded bg-white/90 px-2 py-1 text-xs shadow">Từ {formatCurrency(cheap.price, cheap.currency)}</span>)}
          <SafeImage src={product.image} alt={product.name} fill className="object-cover" sizes="(min-width: 1024px) 25vw, 100vw" />
        </div>
        <h3 className="mt-3 text-lg font-semibold leading-tight">{product.name}</h3>
      </Link>
      <p className="mt-1 text-sm text-gray-600 line-clamp-2">{product.description}</p>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-sm text-gray-700">⭐ {product.rating} ({product.review_count})</span>
        <span className="text-sm font-medium">{cheap ? formatCurrency(cheap.price, cheap.currency) : "—"}</span>
      </div>
      <div className="mt-4 flex gap-2">
        <Link className="btn btn-primary" href={`/p/${product.slug}`}>Xem chi tiết</Link>
        <Link className="btn btn-outline" href={`/go/${product.slug}`}>Mua giá tốt</Link>
      </div>
    </div>
  );
}
