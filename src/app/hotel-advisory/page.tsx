import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

import { HotelAdvisoryPage } from "@/components/hotel-advisory-page";
import { getSiteConfigFromHeaders } from "@/lib/hostname";

export async function generateMetadata(): Promise<Metadata> {
  const site = getSiteConfigFromHeaders(await headers());

  if (site.slug !== "advisory") {
    return {};
  }

  return {
    title: "Hotel & Hospitality Advisory | Hacoco Advisory",
    description:
      "Hotel acquisition, sale, greenfield and brownfield development, M&A, valuation and on-ground advisory for owners, investors, developers and operators in India.",
    keywords: [
      "hotel advisory India",
      "hotel acquisitions",
      "hotel sales",
      "hotel development advisory",
      "hotel M&A",
      "hotel valuation",
      "hospitality investment advisory",
    ],
    alternates: { canonical: `https://${site.primaryDomain}/hotel-advisory` },
    openGraph: {
      title: "Hotel & Hospitality Advisory | Hacoco Advisory",
      description:
        "Hotel acquisition, sale, development, M&A, valuation and on-ground advisory for selected hospitality mandates.",
      url: `https://${site.primaryDomain}/hotel-advisory`,
      siteName: site.brand.name,
      locale: "en_IN",
      type: "website",
    },
  };
}

export default async function HotelAdvisoryRoute() {
  const site = getSiteConfigFromHeaders(await headers());

  if (site.slug !== "advisory") {
    notFound();
  }

  return <HotelAdvisoryPage site={site} />;
}
