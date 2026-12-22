import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";

import { AnalyticsProvider } from "@/components/analytics-provider";
import { SiteHeader, Wordmark } from "@/components/capital/site-header";
import { capitalSite, capitalUrl } from "@/lib/capital-metadata";
import { capitalMenu, capitalNotice } from "@/lib/capital-pages";

import "./capital.css";

const montserrat = localFont({
  src: "../fonts/montserrat-latin.woff2",
  variable: "--font",
  display: "swap",
  weight: "400 700",
});

const googleVerification = process.env.GOOGLE_SITE_VERIFICATION_CAPITAL?.trim();
const bingVerification = process.env.BING_SITE_VERIFICATION_CAPITAL?.trim();

export const metadata: Metadata = {
  applicationName: capitalSite.brand.name,
  metadataBase: new URL(capitalUrl),
  authors: [{ name: capitalSite.brand.name }],
  creator: capitalSite.brand.name,
  publisher: capitalSite.brand.name,
  category: "Real Estate",
  manifest: "/manifest.webmanifest",
  formatDetection: { address: false, email: false, telephone: false },
  icons: {
    icon: [{ url: "/icons/hacoco-capital-96.png", type: "image/png", sizes: "96x96" }],
    shortcut: "/icons/hacoco-capital-96.png",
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

// The header and footer live here, so they stay put while pages change.
export default function CapitalRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={montserrat.variable} data-scroll-behavior="smooth">
      <body>
        <AnalyticsProvider />
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <SiteHeader menu={capitalMenu} />
        <main id="content">{children}</main>
        <footer className="bottom">
          <Wordmark />
          <a href={`mailto:${capitalSite.footer.email}`}>{capitalSite.footer.email}</a>
          <nav aria-label="Footer">
            <Link href="/hospitality">Hotels</Link>
            <Link href="/disclaimer">Disclaimer</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
          <p>{capitalNotice}</p>
        </footer>
      </body>
    </html>
  );
}
