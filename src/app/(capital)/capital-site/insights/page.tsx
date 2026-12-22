import Link from "next/link";

import { NextPage, Opening, Start } from "@/components/capital/sections";
import { capitalInsights } from "@/lib/capital-content";
import { capitalMetadata } from "@/lib/capital-metadata";
import { pages } from "@/lib/capital-pages";

export const metadata = capitalMetadata({
  title: "Insights on Private Property Deals",
  description:
    "Short notes from Hacoco Capital on mandates, income property, land, redevelopment, private sales and exits.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <Opening page={pages.insights} />
      <ul className="notes">
        {capitalInsights.map((insight) => (
          <li key={insight.slug}>
            <h2>
              <Link href={`/insights/${insight.slug}`}>{insight.title}</Link>
            </h2>
            <div>
              <p>{insight.thesis}</p>
              <small>{insight.category}</small>
            </div>
          </li>
        ))}
      </ul>
      <Start />
      <NextPage page={pages.about} />
    </>
  );
}
