import Link from "next/link";
import { notFound } from "next/navigation";

import { DealFacts, KeyTag } from "@/components/advisory/deals";
import { BriefSection } from "@/components/advisory/sections";
import { SiteShell } from "@/components/advisory/site-shell";
import { JsonLd } from "@/components/seo-structured-data";
import { advisoryMetadata, advisorySite, advisoryUrl } from "@/lib/advisory-metadata";
import { dayMonth, dealsPath, digestHref, digests } from "@/lib/hotel-deals";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return digests.map(({ slug }) => ({ slug }));
}

async function findDigest(params: PageProps["params"]) {
  const { slug } = await params;
  return digests.find((digest) => digest.slug === slug);
}

export async function generateMetadata({ params }: PageProps) {
  const digest = await findDigest(params);
  if (!digest) return { title: "Page not found | Hacoco Advisory" };

  return advisoryMetadata({
    title: digest.title,
    description: digest.description,
    path: digestHref(digest),
  });
}

export default async function DigestPage({ params }: PageProps) {
  const digest = await findDigest(params);
  if (!digest) notFound();

  const url = `${advisoryUrl}${digestHref(digest)}`;
  const publisher = { "@type": "Organization", name: advisorySite.brand.name, url: advisoryUrl };
  const others = digests.filter((item) => item !== digest);

  return (
    <SiteShell hasForm path={digestHref(digest)}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: digest.title,
              description: digest.description,
              datePublished: digest.date,
              dateModified: digest.date,
              mainEntityOfPage: url,
              url,
              image: `${advisoryUrl}${advisorySite.seo.ogImage}`,
              author: publisher,
              publisher,
              inLanguage: "en",
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                ["Home", advisoryUrl],
                ["Hotel deals", `${advisoryUrl}${dealsPath}`],
                [digest.title, url],
              ].map(([name, item], index) => ({
                "@type": "ListItem",
                position: index + 1,
                name,
                item,
              })),
            },
          ],
        }}
      />
      <section className="page-top">
        <h1>{digest.title}</h1>
        <p className="lead">{digest.intro}</p>
        <p className="digest-date">
          <Link className="tap" href={dealsPath}>
            All hotel deals
          </Link>
          <span className="soft">
            Published <time dateTime={digest.date}>{dayMonth(digest.date, true)}</time>
          </span>
        </p>
      </section>

      <section className="follows">
        {digest.deals.map((deal) => (
          <article className="deal" id={deal.id} key={deal.id}>
            <KeyTag keys={deal.keys} />
            <div>
              <h2>{deal.headline}</h2>
              <DealFacts deal={deal} />
              {deal.facts.map((fact) => (
                <p key={fact}>{fact}</p>
              ))}
              <p className="deal-sources">
                {deal.sources.length > 1 ? "Sources:" : "Source:"}
                {deal.sources.map((source) => (
                  <a
                    className="tap"
                    href={source.href}
                    key={source.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {source.name}
                  </a>
                ))}
              </p>
            </div>
            <div className="deal-meaning">
              <h3>What it means</h3>
              <p>{deal.meaning}</p>
            </div>
          </article>
        ))}
      </section>

      {digest.numbers ? (
        <section className="deal-numbers">
          <h2>{digest.numbers.title}</h2>
          <dl>
            {digest.numbers.items.map(([figure, meaning]) => (
              <div key={figure}>
                <dt>{figure}</dt>
                <dd>{meaning}</dd>
              </div>
            ))}
          </dl>
          <p>
            {digest.numbers.note}{" "}
            <a href={digest.numbers.source.href} rel="noopener noreferrer" target="_blank">
              {digest.numbers.source.name}
            </a>
          </p>
        </section>
      ) : null}

      <section className="split">
        <h2>How we put this together</h2>
        <div>
          <p>
            We use public announcements and news reports, and link to each one. Prices appear only
            when they have been made public. &quot;What it means&quot; is our own opinion. It is
            not investment advice, or a view on any company&apos;s shares.
          </p>
          <p className="more">
            Seen a mistake?{" "}
            <a href={`mailto:${advisorySite.footer.email}`}>Tell us and we will correct it</a>.
          </p>
        </div>
      </section>

      {others.length ? (
        <section className="split follows">
          <h2>Earlier digests</h2>
          <ul className="ruled">
            {others.map((other) => (
              <li key={other.slug}>
                <Link className="tap" href={digestHref(other)}>
                  {other.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <BriefSection />
    </SiteShell>
  );
}
