import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

import { HotelAdvisoryPage } from "@/components/hotel-advisory-page";
import { getSiteConfigFromHeaders } from "@/lib/hostname";
import { advisoryServices } from "@/lib/hospitality-content";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return advisoryServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const site = getSiteConfigFromHeaders(await headers());
  const { slug } = await params;
  const service = advisoryServices.find(s => s.slug === slug);

  if (site.slug !== "advisory" || !service) {
    return {};
  }

  const title = `${service.title} | Hacoco Advisory`;
  const description = `${service.summary} Hacoco Advisory supports selected hotel mandates in India.`;

  return {
    title,
    description,
    keywords: [service.title, "hotel advisory India", "hospitality transactions", service.eyebrow],
    alternates: { canonical: `https://${site.primaryDomain}/hotel-advisory/${service.slug}` },
    openGraph: {
      title,
      description,
      url: `https://${site.primaryDomain}/hotel-advisory/${service.slug}`,
      siteName: site.brand.name,
      locale: "en_IN",
      type: "website",
    },
  };
}

export default async function HotelAdvisoryDetailRoute({ params }: PageProps) {
  const site = getSiteConfigFromHeaders(await headers());
  const { slug } = await params;
  const service = advisoryServices.find(s => s.slug === slug);

  if (site.slug !== "advisory" || !service) {
    notFound();
  }

  return <HotelAdvisoryPage service={service} site={site} />;
}
