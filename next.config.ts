import path from "node:path";

import type { NextConfig } from "next";

// hacocoadvisory.com has its own root layout in src/app/(advisory). These host
// rules send its page requests there; the public URLs do not change. The last
// pattern lets preview deployments of an "advisory-*" branch show this site.
const advisoryHost = [
  {
    type: "host" as const,
    value:
      "(?:(?:www\\.)?hacocoadvisory\\.(?:com|local|localhost)|hacoco-art-domains-git-advisory-.+\\.vercel\\.app)",
  },
];

// hacococapital.com works the same way, from src/app/(capital).
const capitalHost = [
  {
    type: "host" as const,
    value:
      "(?:(?:www\\.)?hacococapital\\.(?:com|local|localhost)|hacoco-art-domains-git-capital-.+\\.vercel\\.app)",
  },
];

// Hotel work moved to Hacoco Advisory in December 2026.
const hotelPages = {
  "hotel-acquisitions": "/hotel-advisory/hotel-acquisitions",
  "hotel-sales": "/hotel-advisory/hotel-sales",
  "hotel-development": "/hotel-advisory/hotel-brand-partners",
  "hotel-ma": "/hotel-advisory/hotel-acquisitions",
  "hotel-valuation": "/hotel-advisory/hotel-valuation",
  "hotel-advisory": "/hotel-advisory",
};

const southDelhiGuide =
  "south-delhi-property-investment-guide-defence-colony-gk-vasant-vihar";

// Paths on those domains that are files or shared handlers rather than pages.
const sharedPaths = [
  "advisory-site", // already rewritten: beforeFiles rules run in sequence
  "capital-site",
  "_next/",
  "_vercel/",
  "api/",
  "archive/",
  "icons/",
  "images/",
  "og-",
  "icon$",
  "apple-icon$",
  "favicon\\.ico$",
  "robots\\.txt$",
  "sitemap\\.xml$",
  "llms\\.txt$",
  "manifest\\.webmanifest$",
].join("|");

const nextConfig: NextConfig = {
  // These two are made on request, so they need the article files at hand.
  outputFileTracingIncludes: {
    "/sitemap.xml": ["./content/articles/*.md"],
    "/llms.txt": ["./content/articles/*.md"],
  },
  allowedDevOrigins: [
    "hacococapital.local",
    "investwithhacoco.local",
    "hacocoadvisory.local",
    "hacocoadvisory.localhost",
  ],
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [65, 75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/hotel-advisory/hotel-advisory",
        destination: "/hotel-advisory",
        permanent: true,
      },
      // Services that were merged or dropped in December 2026.
      {
        source: "/hotel-advisory/hotel-ma",
        has: advisoryHost,
        destination: "/hotel-advisory/hotel-acquisitions",
        permanent: true,
      },
      {
        source: "/hotel-advisory/hotel-development",
        has: advisoryHost,
        destination: "/hotel-advisory/hotel-brand-partners",
        permanent: true,
      },
      {
        source: "/hotel-advisory/on-ground",
        has: advisoryHost,
        destination: "/hotel-advisory",
        permanent: true,
      },
      { source: "/team", has: advisoryHost, destination: "/about", permanent: true },
      { source: "/contact", has: capitalHost, destination: "/private-desk", permanent: true },
      { source: "/blog/:path*", has: capitalHost, destination: "/insights", permanent: true },
      ...Object.entries(hotelPages).map(([slug, page]) => ({
        source: `/hospitality/${slug}`,
        has: capitalHost,
        destination: `https://hacocoadvisory.com${page}`,
        permanent: true,
      })),
      // Invest With Hacoco is served to every other host.
      ...Object.entries({
        "": "",
        "/south-delhi-real-estate-investment-guide": `/${southDelhiGuide}`,
        "/best-places-to-buy-property-in-south-delhi": `/${southDelhiGuide}`,
        "/builder-floors-in-south-delhi": `/${southDelhiGuide}`,
        "/nri-guide-to-buying-south-delhi-real-estate":
          "/dubai-real-estate-free-zone-company-setup-investor-guide",
        "/:slug": "/:slug",
      }).map(([from, to]) => ({
        source: `/blog${from}`,
        missing: advisoryHost,
        destination: `/market-intelligence${to}`,
        permanent: true,
      })),
      { source: "/invest-preview", destination: "/", permanent: false },
      { source: "/og-hacococapital.png", destination: "/images/capital/og.jpg", permanent: true },
      { source: "/capital-site/:path*", destination: "/:path*", permanent: true },
      { source: "/advisory-site/:path*", destination: "/:path*", permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", has: advisoryHost, destination: "/advisory-site" },
        {
          source: `/:path((?!${sharedPaths}).*)`,
          has: advisoryHost,
          destination: "/advisory-site/:path",
        },
        { source: "/", has: capitalHost, destination: "/capital-site" },
        {
          source: `/:path((?!${sharedPaths}).*)`,
          has: capitalHost,
          destination: "/capital-site/:path",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [
      {
        source: "/icons/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, s-maxage=604800, stale-while-revalidate=2592000",
          },
        ],
      },
    ];
  },
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
