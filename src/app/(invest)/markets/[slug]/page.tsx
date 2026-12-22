import { notFound } from "next/navigation";

import { DetailPage } from "@/components/invest/detail-page";
import { marketPlans } from "@/lib/invest-content";
import { investMetadata, investSite } from "@/lib/invest-metadata";
import { getInvestorMarketPage, investorMarketPages } from "@/lib/investor-detail-pages";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

const southDelhi = {
  slug: "south-delhi-homes",
  title: "South Delhi Property Broker & Advisor",
  description:
    "Private South Delhi property broker and acquisition advisor for builder floors, bungalows and select plots across Defence Colony, GK, Vasant Vihar, Panchsheel Park and adjoining prime colonies.",
  areaServed: [
    "South Delhi",
    "Defence Colony",
    "Greater Kailash",
    "Vasant Vihar",
    "Panchsheel Park",
    "Anand Niketan",
    "Jor Bagh",
    "Sunder Nagar",
    "Golf Links",
  ],
};

export function generateStaticParams() {
  return investorMarketPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const page = getInvestorMarketPage((await params).slug);
  if (!page) return {};
  const { title, description } = page.slug === southDelhi.slug ? southDelhi : page;

  return investMetadata({
    title: `${title} | ${investSite.brand.name}`,
    description,
    keywords: page.keywords,
    path: `/markets/${page.slug}`,
  });
}

export default async function MarketPage({ params }: Props) {
  const page = getInvestorMarketPage((await params).slug);
  if (!page) notFound();

  return (
    <DetailPage
      page={page}
      parent={{ name: "Markets", path: "/markets" }}
      plan={marketPlans[page.slug]}
      service={
        page.slug === southDelhi.slug
          ? {
              name: "South Delhi Property Brokerage and Acquisition Advisory",
              serviceType: "Property brokerage, sourcing and acquisition advisory",
              areaServed: southDelhi.areaServed,
            }
          : {
              name: `${page.title} Property Acquisition Advisory`,
              serviceType: "Private real estate sourcing and acquisition advisory",
              areaServed: [page.title],
            }
      }
    />
  );
}
