"use client";

import type { ImageLoaderProps } from "next/image";

// Resize at the source CDN instead of proxying originals through Next.js.
// Pexels originals can exceed 8 MB, which times out the built-in optimizer.
export default function imageLoader({ src, width, quality }: ImageLoaderProps) {
  const url = new URL(src);

  if (url.hostname === "images.pexels.com") {
    url.search = new URLSearchParams({
      auto: "compress",
      cs: "tinysrgb",
      w: String(width),
      q: String(quality ?? 75),
    }).toString();
    return url.toString();
  }

  if (url.hostname === "i.pravatar.cc") {
    url.pathname = `/${Math.min(width, 1000)}`;
    return url.toString();
  }

  return src;
}
