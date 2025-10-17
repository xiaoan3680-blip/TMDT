import { NextRequest, NextResponse } from "next/server";
import { findBySlug } from "@/lib/products";

export const runtime = 'edge';
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(req: NextRequest, { params }: { params: { slug: string } }) {
  const product = await findBySlug(params.slug);
  const url = new URL(req.url);
  const retailer = url.searchParams.get("retailer")?.toLowerCase();

  if (!product) return NextResponse.json({ error: "not_found" }, { status: 404 });

  let offer = product.offers[0];
  if (retailer) {
    const found = product.offers.find(o => o.retailer.toLowerCase() === retailer);
    if (found) offer = found;
  }

  const target = new URL(offer.affiliate_url);
  const passthrough = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "src"];
  for (const key of passthrough) {
    const v = url.searchParams.get(key);
    if (v) target.searchParams.set(key, v);
  }

  const clickId = Math.random().toString(36).slice(2);
  if (!target.searchParams.get("aff_sub")) target.searchParams.set("aff_sub", clickId);
  if (!target.searchParams.get("sub_id")) target.searchParams.set("sub_id", clickId);

  target.searchParams.set("aff_src", "tmdt");
  target.searchParams.set("aff_slug", product.slug);
  target.searchParams.set("aff_retailer", offer.retailer);

  console.log(JSON.stringify({ type: "affiliate_click", slug: product.slug, retailer: offer.retailer, ts: Date.now() }));

  return NextResponse.redirect(target.toString(), { status: 302 });
}
