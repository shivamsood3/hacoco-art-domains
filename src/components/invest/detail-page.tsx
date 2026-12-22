import Link from "next/link";

import { JsonLd } from "@/components/seo-structured-data";
import type { PagePlan } from "@/lib/invest-content";
import { investSite, investUrl } from "@/lib/invest-metadata";
import type { InvestorDetailPage } from "@/lib/investor-detail-pages";
import { listingsFor } from "@/lib/listings";

import { PlaceMap } from "./drawings";
import { anchor, PhotoBox, Properties, Reading, ReadNext, Start } from "./sections";

export function breadcrumbs(items: Array<[name: string, path: string]>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["Home", ""], ...items].map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${investUrl}${path}`,
    })),
  };
}

export function DetailPage({
  page,
  plan,
  parent,
  service,
  children,
}: {
  page: InvestorDetailPage;
  plan: PagePlan;
  parent: { name: string; path: string };
  service: { name: string; serviceType: string; areaServed: string[] };
  children?: React.ReactNode;
}) {
  const path = `${parent.path}/${page.slug}`;
  const pictured = plan.photo ?? plan.map;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              "@id": `${investUrl}${path}/#service`,
              name: service.name,
              description: page.description,
              url: `${investUrl}${path}`,
              serviceType: service.serviceType,
              areaServed: service.areaServed.map((name) => ({ "@type": "Place", name })),
              provider: {
                "@type": "Organization",
                "@id": `${investUrl}/#organization`,
                name: investSite.brand.name,
                url: investUrl,
              },
            },
            breadcrumbs([
              [parent.name, parent.path],
              [page.title, path],
            ]),
          ],
        }}
      />
      <div className={pictured ? "head" : "head head--dark"}>
        <div>
          <h1>{plan.name}</h1>
          <p>{plan.intro}</p>
          <Link className="button" href="/contact">
            Tell us what you need
          </Link>
        </div>
        {plan.photo ? (
          <PhotoBox photo={plan.photo} priority sizes="(max-width: 1000px) 90vw, 55vw" />
        ) : plan.map ? (
          <PlaceMap marked={plan.map} />
        ) : (
          <ul className="cells">
            {page.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>
      {children}
      <Reading
        headings={page.sections.map(({ heading }) => ({ id: anchor(heading), text: heading }))}
      >
        {pictured ? (
          <ul className="points">
            {page.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
        {page.sections.map((section) => (
          <section key={section.heading}>
            <h2 id={anchor(section.heading)}>{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
      </Reading>
      {plan.listings.length ? (
        <section className="for-sale">
          <h2>What we have now</h2>
          <Properties listings={listingsFor(plan.listings)} />
          <p>
            <Link href="/listings">See everything for sale</Link>
          </p>
        </section>
      ) : null}
      <ReadNext articles={plan.articles} pages={plan.pages} />
      <Start />
    </>
  );
}
