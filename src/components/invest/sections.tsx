import Image from "next/image";
import Link from "next/link";

import { articleHref, getArticle } from "@/lib/articles";
import { pageName } from "@/lib/invest-content";
import type { Photo } from "@/lib/invest-photos";
import { listingHref, type InvestorListing } from "@/lib/listings";

import { AerialPlot, Outline, PlaceMap, ToScale } from "./drawings";

export function Start({
  title = "Tell us what you want to buy.",
  copy = "The place, a rough budget and what it is for. That is enough to begin.",
  button = "Send your requirement",
  href = "/contact",
}: {
  title?: string;
  copy?: string;
  button?: string;
  href?: string;
}) {
  return (
    <section className="start">
      <h2>{title}</h2>
      <p>{copy}</p>
      <div>
        <Link className="button" href={href}>
          {button}
        </Link>
        <a href="mailto:shiv@hacococapital.com">shiv@hacococapital.com</a>
      </div>
    </section>
  );
}

export function PhotoBox({
  photo,
  sizes,
  priority,
}: {
  photo: Photo;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <figure className="photo-box">
      <span className="photo">
        <Image alt={photo.alt} placeholder="blur" priority={priority} sizes={sizes} src={photo.image} />
        <Outline />
      </span>
      {photo.area ? <figcaption>{photo.area}. This shows the area, not a property for sale.</figcaption> : null}
    </figure>
  );
}

/** The most honest picture we have: the property, its size, or where it is. */
export function ListingPicture({
  listing,
  sizes,
  priority,
}: {
  listing: InvestorListing;
  sizes: string;
  priority?: boolean;
}) {
  if (listing.slug.startsWith("baghpat")) return <AerialPlot priority={priority} sizes={sizes} />;
  if (listing.photo) return <PhotoBox photo={listing.photo} priority={priority} sizes={sizes} />;
  if (listing.plot) return <ToScale plot={listing.plot} />;
  return <PlaceMap marked={["Haridwar", "Dehradun"]} />;
}

export function Properties({ listings }: { listings: InvestorListing[] }) {
  const pictured = listings.filter((item) => (item.photo && !item.photo.area) || item.plot);
  const plain = listings.filter((item) => !pictured.includes(item));

  return (
    <div className="properties">
      {pictured.map((listing) => (
        <Link className="property" href={listingHref(listing)} key={listing.slug}>
          <ListingPicture listing={listing} sizes="(max-width: 800px) 90vw, 45vw" />
          <h3>{listing.short}</h3>
          <p>{listing.line}</p>
          <p>{listing.price}</p>
        </Link>
      ))}
      {plain.length ? (
        <ul className="unseen">
          {plain.map((listing) => (
            <li key={listing.slug}>
              <Link href={listingHref(listing)}>
                <h3>{listing.short}</h3>
                <p>{listing.line}</p>
                <p>{listing.price}</p>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

/** A short list of articles and pages to read next. */
export function ReadNext({
  title = "Read next",
  articles = [],
  pages = [],
}: {
  title?: string;
  articles?: string[];
  pages?: string[];
}) {
  return (
    <section className="read">
      <h2>{title}</h2>
      <ul>
        {articles.map((slug) => {
          const article = getArticle(slug);
          if (!article) throw new Error(`Unknown article: ${slug}`);
          return (
            <li key={slug}>
              <Link href={articleHref(article)}>
                {article.title}
                <small>{article.minutes} minute read</small>
              </Link>
            </li>
          );
        })}
        {pages.map((href) => (
          <li key={href}>
            <Link href={href}>{pageName(href)}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Questions({ items }: { items: ReadonlyArray<{ question: string; answer: string }> }) {
  return (
    <div className="questions">
      {items.map((item) => (
        <details key={item.question}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function anchor(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** Long text beside a list of its headings. Used by articles, services and markets. */
export function Reading({
  headings,
  children,
}: {
  headings: Array<{ id: string; text: string }>;
  children: React.ReactNode;
}) {
  return (
    <div className="reading">
      <nav aria-label="On this page">
        <details open>
          <summary>On this page</summary>
          <ol>
            {headings.map((heading) => (
              <li key={heading.id}>
                <a href={`#${heading.id}`}>{heading.text}</a>
              </li>
            ))}
          </ol>
        </details>
      </nav>
      <div className="prose">{children}</div>
    </div>
  );
}
