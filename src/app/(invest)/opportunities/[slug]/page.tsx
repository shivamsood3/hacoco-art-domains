import Link from "next/link";
import { notFound } from "next/navigation";

import { breadcrumbs } from "@/components/invest/detail-page";
import { ListingPicture, Properties, ReadNext, Start } from "@/components/invest/sections";
import { JsonLd } from "@/components/seo-structured-data";
import { marketPlans, servicePlans } from "@/lib/invest-content";
import { investMetadata, investSite, investUrl } from "@/lib/invest-metadata";
import {
  beforeYouBuy,
  getInvestorListing,
  investorListings,
  type InvestorListing,
} from "@/lib/listings";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return investorListings.map(({ slug }) => ({ slug }));
}

function pageImage({ photo }: InvestorListing) {
  return photo ? { src: photo.image.src, alt: photo.alt } : undefined;
}

export async function generateMetadata({ params }: Props) {
  const listing = getInvestorListing((await params).slug);
  if (!listing) return {};

  return investMetadata({
    title: `${listing.title}, ${listing.location} | Hacoco`,
    description: listing.summary,
    path: `/opportunities/${listing.slug}`,
    image: pageImage(listing),
  });
}

const reading = {
  land: { plan: servicePlans["north-india-land-acquisition"], page: "/services/north-india-land-acquisition" },
  delhi: { plan: marketPlans["south-delhi-homes"], page: "/markets/south-delhi-homes" },
  goa: { plan: marketPlans["goa-villas"], page: "/markets/goa-villas" },
  dubai: { plan: marketPlans["dubai-property"], page: "/markets/dubai-property" },
};

export default async function OpportunityPage({ params }: Props) {
  const listing = getInvestorListing((await params).slug);
  if (!listing) notFound();

  const path = `/opportunities/${listing.slug}`;
  const sold = listing.status === "Sold";
  const contact = sold ? "/contact" : `/contact?listing=${listing.slug}`;
  const next = reading[listing.kind];
  const image = pageImage(listing);
  const others = investorListings
    .filter((item) => item !== listing && item.kind === listing.kind && item.status !== "Sold")
    .slice(0, 4);
  const facts = [
    ["Where", listing.location],
    ["Kind", listing.category],
    ["Size", listing.size],
    ["Bedrooms", listing.bedrooms],
    ["Bathrooms", listing.bathrooms],
    ["Price", sold ? undefined : listing.price],
    ["Status", listing.status],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Offer",
              name: listing.title,
              description: listing.summary,
              url: `${investUrl}${path}`,
              availability: sold ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
              itemOffered: {
                "@type": "Place",
                name: listing.title,
                address: listing.location,
                ...(image && !listing.photo?.area ? { image: `${investUrl}${image.src}` } : {}),
              },
              seller: { "@type": "Organization", name: investSite.brand.name, url: investUrl },
            },
            breadcrumbs([
              ["Opportunities", "/listings"],
              [listing.title, path],
            ]),
          ],
        }}
      />
      <div className="head">
        <div>
          <h1>{listing.name}</h1>
          <p>{listing.price}</p>
          <Link className="button" href={contact}>
            {sold ? "Look for something similar" : "Ask about this property"}
          </Link>
        </div>
        <ListingPicture listing={listing} priority sizes="(max-width: 1000px) 95vw, 55vw" />
      </div>

      <section className="deal">
        <dl>
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div>
          {listing.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {listing.points.length ? (
            <ul className="points">
              {listing.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>

      <section className="before">
        <h2>Before you buy</h2>
        <div>
          <p>
            {beforeYouBuy[listing.category === "Commercial building" ? "commercial" : listing.kind]}
          </p>
          <p>
            We share the papers directly with serious buyers. What we say here comes from the owner,
            so have your own lawyer and technical adviser check it.
          </p>
        </div>
      </section>

      {others.length ? (
        <section className="for-sale">
          <h2>{{ land: "Other land", delhi: "Also in Delhi", goa: "Also in Goa", dubai: "Also in Dubai" }[listing.kind]}</h2>
          <Properties listings={others} />
          <p>
            <Link href="/listings">See everything for sale</Link>
          </p>
        </section>
      ) : null}
      <ReadNext articles={next.plan.articles.slice(0, 1)} pages={[next.page, "/listings"]} />
      {sold ? (
        <Start />
      ) : (
        <Start
          button="Ask about this property"
          copy="We will tell you if it is still available, and what the owner can share."
          href={contact}
          title="Want to know more?"
        />
      )}
    </>
  );
}
