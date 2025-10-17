"use client";
import Image, { ImageProps } from "next/image";
import { useMemo, useState } from "react";

const ALLOWED_HOSTS = [
  "images.unsplash.com",
  "picsum.photos",
  "down-vn.img.susercontent.com",
  "cf.shopee.vn",
  "lzd-img-global.slatic.net",
  "salt.tikicdn.com",
  "m.media-amazon.com",
  "images-na.ssl-images-amazon.com",
];

type Props = Omit<ImageProps, "src" | "alt"> & { src: string; alt: string };

export default function SafeImage({ src, alt, ...rest }: Props) {
  const [err, setErr] = useState(false);
  const host = useMemo(() => { try { return new URL(src).hostname; } catch { return ""; } }, [src]);
  const unoptimized = host && !ALLOWED_HOSTS.some(h => host === h || host.endsWith("." + h));
  const finalSrc = err ? "/fallback-image.svg" : src;
  return <Image src={finalSrc} alt={alt} onError={() => setErr(true)} unoptimized={unoptimized} quality={90} {...rest} />;
}
