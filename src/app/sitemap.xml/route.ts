import { advisoryServices } from "@/lib/hospitality-content";
import { headers } from "next/headers";

import { capitalInsights, transactionStrategies } from "@/lib/capital-content";
import { hospitalityServices } from "@/lib/hospitality-content";
import { investorBlogPosts, investorInsightsBasePath } from "@/lib/blog";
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
  const paths = ["", "/about", "/contact", "/privacy", "/terms"];

  if (site.slug === "investor") {
    paths.push(
      "/family-offices",
      "/listings",
      investorMarketsBasePath,
      ...investorListings.map((listing) => `/opportunities/${listing.slug}`),
      investorServicesBasePath,
      investorInsightsBasePath,
      ...investorBlogPosts.map((post) => `${investorInsightsBasePath}/${post.slug}`),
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
      "/private-desk",
      "/disclaimer",
      "/strategies",
      "/insights",
      ...transactionStrategies.map((strategy) => `/strategies/${strategy.slug}`),
      ...hospitalityServices.map((service) => `/hospitality/${service.slug}`),
      ...capitalInsights.map((insight) => `/insights/${insight.slug}`),
    );
  }

  if (site.slug === "advisory") {
    paths.push(
      "/team",
      "/hotel-advisory",
      ...advisoryServices.map((service) => `/hotel-advisory/${service.slug}`),
    );
  }

  const urls = paths
    .map((path) => {
      const priority = path === "" ? "1.0" : path === investorInsightsBasePath ? "0.8" : "0.6";

      return [
        "  <url>",
        `    <loc>${escapeXml(`${baseUrl}${path}`)}</loc>`,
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
