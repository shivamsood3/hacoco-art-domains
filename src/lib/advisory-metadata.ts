import type { Metadata } from "next";

import { getSiteConfigByDomain } from "./site-config";

export const advisorySite = getSiteConfigByDomain("hacocoadvisory.com");
export const advisoryUrl = `https://${advisorySite.primaryDomain}`;

const ogImage = {
  url: `${advisoryUrl}${advisorySite.seo.ogImage}`,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: advisorySite.hero.image.alt,
};

export function advisoryMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} | ${advisorySite.brand.name}`;
  const url = `${advisoryUrl}${path}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: advisorySite.brand.name,
      locale: "en_IN",
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}
