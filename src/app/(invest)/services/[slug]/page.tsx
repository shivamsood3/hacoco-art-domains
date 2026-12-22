import { notFound } from "next/navigation";

import { DetailPage } from "@/components/invest/detail-page";
import { Plots } from "@/components/invest/plots";
import { servicePlans } from "@/lib/invest-content";
import { investMetadata, investSite } from "@/lib/invest-metadata";
import { getInvestorServicePage, investorServicePages } from "@/lib/investor-detail-pages";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return investorServicePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const page = getInvestorServicePage((await params).slug);
  if (!page) return {};

  return investMetadata({
    title: `${page.title} | ${investSite.brand.name}`,
    description: page.description,
    keywords: page.keywords,
    path: `/services/${page.slug}`,
  });
}

export default async function ServicePage({ params }: Props) {
  const page = getInvestorServicePage((await params).slug);
  if (!page) notFound();

  const land = page.slug === "north-india-land-acquisition";
  const plan = servicePlans[page.slug];

  return (
    <DetailPage
      page={page}
      parent={{ name: "Services", path: "/services" }}
      // The land page shows every plot to scale instead of a short list.
      plan={land ? { ...plan, listings: [] } : plan}
      service={{ name: page.title, serviceType: page.title, areaServed: investSite.seo.serviceAreas ?? [] }}
    >
      {land ? <Plots /> : null}
    </DetailPage>
  );
}
