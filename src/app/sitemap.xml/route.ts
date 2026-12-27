import { advisoryServiceSummaries } from "@/lib/advisory-facts";
import { headers } from "next/headers";

import { dealsPath, digestHref, digests } from "@/lib/hotel-deals";

import { capitalInsights } from "@/lib/capital-content";
import { deals } from "@/lib/capital-pages";
import { articleHref, articles, articlesPath } from "@/lib/articles";
import { getSiteConfigFromHeaders } from "@/lib/hostname";
import {
  investorMarketPages,
  investorMarketsBasePath,
  investorServicePages,
  investorServicesBasePath,
} from "@/lib/investor-detail-pages";
import { investorListings } from "@/lib/listings";

export async function GET() {
  const headerStore = await headers();
  const site = getSiteConfigFromHeaders(headerStore);
  const baseUrl = `https://${site.primaryDomain}`;
  const contactPath = site.slug === "capital" ? "/private-desk" : "/contact";
  const paths = ["", "/about", contactPath, "/privacy", "/terms"];

  if (site.slug === "investor") {
    paths.push(
      "/family-offices",
      "/listings",
      investorMarketsBasePath,
      ...investorListings.map((listing) => `/opportunities/${listing.slug}`),
      investorServicesBasePath,
      articlesPath,
      ...articles.map(articleHref),
      ...investorServicePages.map((page) => `${investorServicesBasePath}/${page.slug}`),
      ...investorMarketPages.map((page) => `${investorMarketsBasePath}/${page.slug}`),
    );
  }

  if (site.slug === "capital") {
    paths.push(
      "/family-offices",
      "/capital",
      "/transactions",
      "/hospitality",
      "/disclaimer",
      "/strategies",
      "/insights",
      ...deals.map((deal) => `/strategies/${deal.slug}`),
      ...capitalInsights.map((insight) => `/insights/${insight.slug}`),
    );
  }

  if (site.slug === "advisory") {
    paths.push(
      "/hotel-advisory",
      ...advisoryServiceSummaries.map((service) => `/hotel-advisory/${service.slug}`),
      dealsPath,
      ...digests.map(digestHref),
    );
  }

  const revised =
    site.slug === "investor"
      ? new Map(articles.map((article) => [articleHref(article), article.updated ?? article.date]))
      : new Map(
          site.slug === "advisory" ? digests.map((digest) => [digestHref(digest), digest.date]) : [],
        );
  if (revised.size) {
    const index = site.slug === "investor" ? articlesPath : dealsPath;
    revised.set(index, [...revised.values()].sort().at(-1)!);
  }

  const urls = paths
    .map((path) => {
      const priority = path === "" ? "1.0" : path === articlesPath ? "0.8" : "0.6";

      return [
        "  <url>",
        `    <loc>${escapeXml(`${baseUrl}${path}`)}</loc>`,
        ...(revised.has(path) ? [`    <lastmod>${revised.get(path)}</lastmod>`] : []),
        `    <priority>${priority}</priority>`,
        "  </url>",
      ].join("\n");
    })
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    "</urlset>",
    "",
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Cache-Control": "public, max-age=0, s-maxage=3600",
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}
