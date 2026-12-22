"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import mark from "../../../public/images/advisory/hacoco-mark.png";

export function Wordmark() {
  return (
    <Link className="wordmark" href="/">
      <Image alt="" height={36} src={mark} />
      <span>
        Invest With <b>Hacoco</b>
      </span>
    </Link>
  );
}

export function SiteHeader({ menu }: { menu: Array<{ label: string; href: string }> }) {
  const path = usePathname();
  const inside = (href: string) =>
    path.startsWith(`${href}/`) || (href === "/listings" && path.startsWith("/opportunities/"));
  // Land has its own place in the menu, so Services is not marked on that page.
  const own = menu.some((item) => item.href === path);

  const links = menu.map((item) => (
    <Link
      aria-current={path === item.href ? "page" : !own && inside(item.href) ? "true" : undefined}
      href={item.href}
      key={item.href}
    >
      {item.label}
    </Link>
  ));

  return (
    <header className="top">
      <Wordmark />
      <nav aria-label="Main">{links}</nav>
      <Link className="button" href="/contact">
        Speak to Hacoco
      </Link>
      {/* The key closes the menu when the page changes. */}
      <details className="small-menu" key={path}>
        <summary>Menu</summary>
        <nav aria-label="Main, small screens">
          {links}
          <Link href="/contact">Speak to Hacoco</Link>
        </nav>
      </details>
    </header>
  );
}
