import { ArticleList } from "@/components/invest/article-list";
import { Start } from "@/components/invest/sections";
import { articleHref, articles, articlesPath, longDate, topics } from "@/lib/articles";
import { investMetadata, investSite } from "@/lib/invest-metadata";

export const metadata = investMetadata({
  title: `Market Intelligence | ${investSite.brand.name}`,
  description:
    "Hacoco real estate intelligence covering South Delhi property, Delhi NCR, Dubai, Goa and North India land acquisition.",
  path: articlesPath,
});

export default function ArticlesPage() {
  return (
    <>
      <div className="title">
        <h1>Read before you buy</h1>
        <p>What we have learned about land, homes and new projects, and what we would check first.</p>
      </div>
      <ArticleList
        items={articles.map((article) => ({
          href: articleHref(article),
          title: article.title,
          description: article.description,
          topic: article.topic,
          date: article.date,
          dateLabel: longDate(article.date),
          minutes: article.minutes,
          image: article.image,
          imageAlt: article.imageAlt,
        }))}
        topics={topics.filter((topic) => articles.some((article) => article.topic === topic))}
      />
      <Start
        copy="Ask us directly. If it is a good question, we may write about it."
        button="Ask a question"
        title="Something we have not covered?"
      />
    </>
  );
}
