import type { Metadata } from "next";

import { getSiteConfigByDomain } from "./site-config";

export const investSite = getSiteConfigByDomain("investwithhacoco.com");
export const investUrl = `https://${investSite.primaryDomain}`;

export function investMetadata({
  title,
  description,
  path,
  keywords,
  image,
  published,
  modified,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: { src: string; alt: string };
  published?: string;
  modified?: string;
}): Metadata {
  const url = `${investUrl}${path}`;
  const images = [
    image
      ? { url: `${investUrl}${image.src}`, alt: image.alt }
      : { url: `${investUrl}${investSite.seo.ogImage}`, width: 1200, height: 630, alt: "Invest With Hacoco" },
  ];
  const shared = { title, description, url, siteName: investSite.brand.name, locale: "en_IN", images };

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: url },
    openGraph: published
      ? { ...shared, type: "article", publishedTime: published, modifiedTime: modified ?? published }
      : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
