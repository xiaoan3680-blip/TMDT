"use client";
import { formatCurrency } from "@/lib/format";
import type { Offer } from "@/lib/products";

export default function OfferTable({ offers, productSlug }: { offers: Offer[]; productSlug: string; }) {
  if (!offers?.length) return null;
  return (
    <div className="overflow-x-auto rounded-md border">
      <table className="min-w-full divide-y">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-2 text-left text-xs font-medium uppercase tracking-wider">Nơi bán</th>
            <th className="px-4 py-2 text-left text-xs font-medium uppercase tracking-wider">Giá</th>
            <th className="px-4 py-2"></th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {offers.map((o, i) => (
            <tr key={i} className="bg-white">
              <td className="px-4 py-3">{o.retailer}</td>
              <td className="px-4 py-3">{formatCurrency(o.price, o.currency)}</td>
              <td className="px-4 py-3 text-right">
                <a className="btn btn-primary" href={`/go/${productSlug}?retailer=${encodeURIComponent(o.retailer)}`}
                  onClick={() => { if (typeof window !== "undefined") { window.dispatchEvent(new CustomEvent("affiliate-click", { detail: { slug: productSlug, retailer: o.retailer } })); } }}
                >Xem ưu đãi</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
