"use client";
import { formatCurrency } from "@/lib/format";
import type { Offer } from "@/lib/products";
import { useEffect, useState } from "react";

export default function StickyBuyBar({ slug, offers }: { slug: string; offers: Offer[] }) {
  const best = offers?.slice().sort((a,b)=>a.price-b.price)[0];
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const onScroll = () => { setVisible(window.scrollY > 200); };
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (!best) return null;
  return (
    <div aria-hidden={!visible} className={`fixed inset-x-0 bottom-0 z-40 transition-transform ${visible ? 'translate-y-0' : 'translate-y-full'}`}>
      <div className="mx-auto max-w-5xl">
        <div className="m-3 flex items-center justify-between rounded-lg border bg-white/95 p-3 shadow-lg backdrop-blur">
          <div className="text-sm">
            <div className="font-medium">Giá tốt nhất hiện tại</div>
            <div className="text-gray-700">{best.retailer} · <strong>{formatCurrency(best.price, best.currency)}</strong></div>
          </div>
          <a href={`/go/${slug}?retailer=${encodeURIComponent(best.retailer)}`} className="btn btn-primary">Mua ngay</a>
        </div>
      </div>
    </div>
  );
}
