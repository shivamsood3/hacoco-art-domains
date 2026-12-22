import type { Metadata } from "next";

import { getSiteConfigByDomain } from "./site-config";

export const capitalSite = getSiteConfigByDomain("hacococapital.com");
export const capitalUrl = `https://${capitalSite.primaryDomain}`;

export function capitalMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  const fullTitle = title.includes(capitalSite.brand.name)
    ? title
    : `${title} | ${capitalSite.brand.name}`;
  const url = `${capitalUrl}${path}`;
  const images = [
    { url: `${capitalUrl}${capitalSite.seo.ogImage}`, width: 1200, height: 630, alt: "Hacoco Capital" },
  ];

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: capitalSite.brand.name,
      locale: "en_IN",
      type,
      images,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}
