import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import { AnalyticsProvider } from "@/components/analytics-provider";
import { advisorySite, advisoryUrl } from "@/lib/advisory-metadata";

import "./advisory.css";

// Pages are static. A daily refresh keeps the footer year current.
export const revalidate = 86400;

const montserrat = localFont({
  src: "../fonts/montserrat-latin.woff2",
  variable: "--font-heading",
  display: "swap",
  weight: "400 700",
});

const instrumentSans = localFont({
  src: "../fonts/instrument-sans-latin.woff2",
  variable: "--font-body",
  display: "swap",
  weight: "400 600",
});

const googleVerification = process.env.GOOGLE_SITE_VERIFICATION_ADVISORY?.trim();
const bingVerification = process.env.BING_SITE_VERIFICATION_ADVISORY?.trim();

export const metadata: Metadata = {
  applicationName: advisorySite.brand.name,
  metadataBase: new URL(advisoryUrl),
  authors: [{ name: advisorySite.brand.name }],
  creator: advisorySite.brand.name,
  publisher: advisorySite.brand.name,
  category: "Hotel Advisory",
  manifest: "/manifest.webmanifest",
  formatDetection: { address: false, email: false, telephone: false },
  icons: {
    icon: [{ url: "/icons/hacoco-advisory-96.png", type: "image/png", sizes: "96x96" }],
    shortcut: "/icons/hacoco-advisory-96.png",
    apple: [{ url: "/images/advisory/hacoco-logo.png", type: "image/png", sizes: "192x192" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    ...(googleVerification ? { google: googleVerification } : {}),
    ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {}),
  },
};

export const viewport: Viewport = { colorScheme: "light", themeColor: "#ffffff" };

export default function AdvisoryRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${montserrat.variable} ${instrumentSans.variable}`}>
      <body>
        <AnalyticsProvider />
        {children}
      </body>
    </html>
  );
}
