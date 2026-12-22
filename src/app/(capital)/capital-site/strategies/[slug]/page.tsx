import Link from "next/link";
import { notFound } from "next/navigation";

import { NextPage, Opening, Pair, Start } from "@/components/capital/sections";
import { capitalInsights } from "@/lib/capital-content";
import { capitalMetadata } from "@/lib/capital-metadata";
import { dealOpening, deals, pages } from "@/lib/capital-pages";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return deals.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const deal = deals.find((item) => item.slug === slug);
  return deal
    ? capitalMetadata({
        title: deal.metaTitle,
        description: `${deal.lead} What Hacoco Capital does for buyers and owners, and what we check first.`,
        path: `/strategies/${slug}`,
      })
    : {};
}

export default async function DealPage({ params }: PageProps) {
  const { slug } = await params;
  const index = deals.findIndex((item) => item.slug === slug);
  const deal = deals[index];
  if (!deal) notFound();

  const insight = capitalInsights.find((item) => item.slug === deal.insight);
  const following = deals[index + 1];

  return (
    <>
      <Opening page={dealOpening(deal, index)} />
      <section className="halves">
        <div className="on-capital">
          <h2>If you have capital</h2>
          <p>{deal.capital}</p>
        </div>
        <div className="on-property">
          <h2>If you have a property</h2>
          <p>{deal.property}</p>
        </div>
      </section>
      <Pair title="What it is worth depends on">
        <p className="large">{deal.value}</p>
      </Pair>
      <Pair
        lead="Legal, tax, technical and valuation points go to specialists you appoint."
        title="What we check"
      >
        <ul className="lines">
          {deal.checks.map((check) => (
            <li key={check}>{check}</li>
          ))}
        </ul>
      </Pair>
      <Pair title="An easy mistake">
        <p className="large">{deal.mistake}</p>
      </Pair>
      <Pair title="We may say no if">
        <p className="large">{deal.decline}</p>
      </Pair>
      {insight ? (
        <Pair title="Read next">
          <Link className="read-next" href={`/insights/${insight.slug}`}>
            {insight.title}
          </Link>
        </Pair>
      ) : null}
      <Start />
      <NextPage page={following ? dealOpening(following, index + 1) : pages.family} />
    </>
  );
}
