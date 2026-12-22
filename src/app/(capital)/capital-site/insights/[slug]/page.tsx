import Link from "next/link";
import { notFound } from "next/navigation";

import { NextPage, Opening, Start } from "@/components/capital/sections";
import { JsonLd } from "@/components/seo-structured-data";
import { capitalInsights } from "@/lib/capital-content";
import { capitalMetadata, capitalSite, capitalUrl } from "@/lib/capital-metadata";
import { deals, type PageOpening, pages } from "@/lib/capital-pages";

type PageProps = { params: Promise<{ slug: string }> };
type Insight = (typeof capitalInsights)[number];

export const dynamicParams = false;

export function generateStaticParams() {
  return capitalInsights.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const insight = capitalInsights.find((item) => item.slug === slug);
  return insight
    ? capitalMetadata({
        title: insight.title,
        description: insight.description,
        path: `/insights/${slug}`,
        type: "article",
      })
    : {};
}

const dealByCategory: Record<string, string> = {
  "Income Assets": "income-assets",
  Development: "development-redevelopment",
  Land: "land",
  "Special Situations": "special-situations",
  "Private Transactions": "private-disposition-advisory",
  Underwriting: "private-acquisitions",
};

function relatedDeal(insight: Insight) {
  return deals.find((deal) => deal.slug === dealByCategory[insight.category]) ?? deals[0];
}

function insightOpening(insight: Insight, index: number): PageOpening {
  const deal = relatedDeal(insight);
  return {
    href: `/insights/${insight.slug}`,
    title: insight.title,
    intro: insight.description,
    side: index % 2 ? "capital" : "property",
    image: deal.image,
    alt: deal.alt,
  };
}

export default async function InsightPage({ params }: PageProps) {
  const { slug } = await params;
  const index = capitalInsights.findIndex((item) => item.slug === slug);
  const insight = capitalInsights[index];
  if (!insight) notFound();

  const deal = relatedDeal(insight);
  const following = capitalInsights[index + 1];
  const published = new Date(insight.published).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: insight.title,
          description: insight.description,
          datePublished: insight.published,
          dateModified: insight.updated,
          mainEntityOfPage: `${capitalUrl}/insights/${insight.slug}`,
          author: { "@type": "Organization", name: capitalSite.brand.name, url: capitalUrl },
          publisher: { "@id": `${capitalUrl}/#organization` },
        }}
      />
      <article>
        <Opening long page={insightOpening(insight, index)} />
        <div className="article">
          <p className="article-point">{insight.thesis}</p>
          <div>
            {insight.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="article-end">
              <time dateTime={insight.published}>{published}</time>
              <Link href={`/strategies/${deal.slug}`}>How we work on {deal.name.toLowerCase()}</Link>
            </p>
          </div>
        </div>
      </article>
      <Start />
      <NextPage long={Boolean(following)} page={following ? insightOpening(following, index + 1) : pages.about} />
    </>
  );
}
