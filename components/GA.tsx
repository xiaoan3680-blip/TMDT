"use client";
import Script from "next/script";
export default function GA() {
  const id = process.env.NEXT_PUBLIC_GA_ID as string | undefined;
  if (!id) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${id}', { anonymize_ip: true });
          window.addEventListener('affiliate-click', (e) => {
            try { const d = e.detail || {}; gtag('event', 'affiliate_click', {slug: d.slug, retailer: d.retailer}); } catch {}
          });
        `}
      </Script>
    </>
  );
}
