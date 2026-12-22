import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { breadcrumbs } from "@/components/invest/detail-page";
import { Reading, ReadNext, Start } from "@/components/invest/sections";
import { JsonLd } from "@/components/seo-structured-data";
import { articleHref, articles, articlesPath, getArticle, longDate } from "@/lib/articles";
import { investMetadata, investSite, investUrl } from "@/lib/invest-metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const article = getArticle((await params).slug);
  if (!article) return {};

  return investMetadata({
    title: article.title,
    description: article.description,
    keywords: article.keywords,
    path: articleHref(article),
    image: article.image ? { src: article.image, alt: article.imageAlt! } : undefined,
    published: article.date,
    modified: article.updated,
  });
}

export default async function ArticlePage({ params }: Props) {
  const article = getArticle((await params).slug);
  if (!article) notFound();

  const url = `${investUrl}${articleHref(article)}`;
  const publisher = { "@type": "Organization", name: investSite.brand.name, url: investUrl };
  const others = articles.filter((item) => item !== article);
  // The same topic first, then the newest.
  const next = [
    ...others.filter((item) => item.topic === article.topic),
    ...others.filter((item) => item.topic !== article.topic),
  ].slice(0, 3);
  const checklist = article.checklist.length
    ? [{ id: "questions-to-answer-first", text: "Questions to answer first" }]
    : [];

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: article.title,
              description: article.description,
              datePublished: article.date,
              dateModified: article.updated ?? article.date,
              mainEntityOfPage: url,
              url,
              image: `${investUrl}${article.image ?? investSite.seo.ogImage}`,
              articleSection: article.topic,
              keywords: article.keywords,
              author: publisher,
              publisher,
              inLanguage: "en",
            },
            breadcrumbs([
              ["Market Intelligence", articlesPath],
              [article.title, articleHref(article)],
            ]),
          ],
        }}
      />
      <div aria-hidden="true" className="progress" />
      <header className="article-head">
        <h1>{article.title}</h1>
        <p>{article.description}</p>
        <p className="note">
          <Link href={articlesPath}>All articles</Link>
          <span>{article.topic}</span>
          <span>
            <time dateTime={article.date}>{longDate(article.date)}</time>
            {article.updated ? <>, updated <time dateTime={article.updated}>{longDate(article.updated)}</time></> : null}
          </span>
          <span>{article.minutes} minute read</span>
        </p>
      </header>
      {article.image ? (
        <div className="article-photo article-photo--wide">
          <Image alt={article.imageAlt!} fill priority sizes="100vw" src={article.image} />
        </div>
      ) : null}
      <Reading headings={[...article.headings, ...checklist]}>
        {article.summary.length ? (
          <section aria-labelledby="in-short" className="in-short">
            <h2 id="in-short">In short</h2>
            <ul>
              {article.summary.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ) : null}
        <div dangerouslySetInnerHTML={{ __html: article.html }} />
        {checklist.length ? (
          <section>
            <h2 id={checklist[0].id}>{checklist[0].text}</h2>
            <ul className="points">
              {article.checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ) : null}
        <p className="note">
          This is general information. It is not legal, tax or investment advice.
        </p>
      </Reading>
      <ReadNext articles={next.map(({ slug }) => slug)} pages={article.related} />
      <Start />
    </article>
  );
}
