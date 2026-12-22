import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import "./capital.css";

const montserrat = localFont({
  src: "../fonts/montserrat-latin.woff2",
  variable: "--font",
  display: "swap",
  weight: "400 700",
});

const signature = localFont({
  src: "../fonts/mrs-saint-delafield-latin.woff2",
  variable: "--signature",
  display: "swap",
  preload: false,
  weight: "400",
});

export const metadata: Metadata = {
  title: "Hacoco Capital preview",
  robots: { index: false, follow: false },
  icons: { icon: "/icons/hacoco-advisory-96.png" },
};

export const viewport: Viewport = { colorScheme: "light", themeColor: "#ffffff" };

export default function CapitalPreviewLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${montserrat.variable} ${signature.variable}`}>
      <body>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
