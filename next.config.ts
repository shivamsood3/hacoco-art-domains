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

// Paths on that domain that are files or shared handlers rather than pages.
const sharedPaths = [
  "advisory-site", // already rewritten: beforeFiles rules run in sequence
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
