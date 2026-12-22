import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";

import { AnalyticsProvider } from "@/components/analytics-provider";
import { SiteHeader, Wordmark } from "@/components/invest/site-header";
import { investMenu } from "@/lib/invest-content";
import { investSite, investUrl } from "@/lib/invest-metadata";

import "./invest.css";

const montserrat = localFont({
  src: "../fonts/montserrat-latin.woff2",
  variable: "--font",
  display: "swap",
  weight: "400 700",
});

const googleVerification = process.env.GOOGLE_SITE_VERIFICATION_INVESTOR?.trim();
const bingVerification = process.env.BING_SITE_VERIFICATION_INVESTOR?.trim();

export const metadata: Metadata = {
  applicationName: investSite.brand.name,
  metadataBase: new URL(investUrl),
  authors: [{ name: investSite.brand.name }],
  creator: investSite.brand.name,
  publisher: investSite.brand.name,
  category: "Real Estate",
  manifest: "/manifest.webmanifest",
  formatDetection: { address: false, email: false, telephone: false },
  icons: {
    icon: [{ url: "/icons/invest-with-hacoco-96.png", type: "image/png", sizes: "96x96" }],
    shortcut: "/icons/invest-with-hacoco-96.png",
    apple: [{ url: "/apple-icon", type: "image/png", sizes: "180x180" }],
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
export default function InvestRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={montserrat.variable} data-scroll-behavior="smooth">
      <body>
        <AnalyticsProvider />
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <SiteHeader menu={investMenu} />
        <main id="content">{children}</main>
        <footer className="bottom">
          <Wordmark />
          <nav aria-label="Footer">
            {investMenu.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
            <Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
          <p>Property details are checked again with the owner before any deal.</p>
        </footer>
      </body>
    </html>
  );
}
