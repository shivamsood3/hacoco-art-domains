import Image from "next/image";
import Link from "next/link";

import { NextPage, Opening, Start } from "@/components/capital/sections";
import { capitalMetadata } from "@/lib/capital-metadata";
import { deals, pages } from "@/lib/capital-pages";

export const metadata = capitalMetadata({
  title: "Private Real Estate Deals We Work On",
  description:
    "Private purchases, income property, land, redevelopment, complicated situations and private sales: what matters in each and what we check.",
  path: "/strategies",
});

export default function DealsPage() {
  return (
    <>
      <Opening page={pages.deals} />
      <ul className="deals">
        {deals.map((deal) => (
          <li key={deal.slug}>
            <div className="deals-photo">
              <Image alt={deal.alt} fill placeholder="blur" sizes="(max-width: 800px) 100vw, 50vw" src={deal.image} />
            </div>
            <div className="deals-words">
              <h2>
                <Link href={`/strategies/${deal.slug}`}>{deal.name}</Link>
              </h2>
              <p>{deal.lead}</p>
              <h3>What it is worth depends on</h3>
              <p>{deal.value}</p>
            </div>
          </li>
        ))}
      </ul>
      <Start />
      <NextPage page={pages.family} />
    </>
  );
}
