import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import "./invest.css";

const montserrat = localFont({
  src: "../fonts/montserrat-latin.woff2",
  variable: "--font",
  display: "swap",
  weight: "400 700",
});

export const metadata: Metadata = {
  title: "Preview | Invest With Hacoco",
  robots: { index: false, follow: false },
  icons: { icon: "/icons/invest-with-hacoco-96.png" },
};

export const viewport: Viewport = { colorScheme: "light", themeColor: "#ffffff" };

export default function InvestRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={montserrat.variable} data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
