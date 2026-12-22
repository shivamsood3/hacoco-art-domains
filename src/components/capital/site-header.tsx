"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import logo from "../../../public/images/advisory/hacoco-mark.png";

export function Wordmark() {
  return (
    <Link className="wordmark" href="/">
      <Image alt="" height={36} src={logo} />
      <span>
        <b>Hacoco</b> Capital
      </span>
    </Link>
  );
}

type MenuItem = { label: string; href: string };

export function SiteHeader({ menu }: { menu: MenuItem[] }) {
  // Pages are built under /capital-site and served without it.
  const path = usePathname().replace(/^\/capital-site/, "") || "/";
  const onDesk = path === "/private-desk";

  const links = menu.map((item) => (
    <Link
      aria-current={
        path === item.href ? "page" : path.startsWith(`${item.href}/`) ? "true" : undefined
      }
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
      <a className="button" href={onDesk ? "#brief" : "#start"}>
        Start a conversation
      </a>
      {/* The key closes the menu when the page changes. */}
      <details className="small-menu" key={path}>
        <summary>Menu</summary>
        <nav aria-label="Main, small screens">
          {links}
          <Link href="/private-desk">Contact</Link>
        </nav>
      </details>
    </header>
  );
}
