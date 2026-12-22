import Image from "next/image";
import Link from "next/link";

import { photographNote } from "@/lib/advisory-content";
import { advisoryContact } from "@/lib/advisory-facts";
import { advisorySite } from "@/lib/advisory-metadata";

import logo from "../../../public/images/advisory/hacoco-logo.png";

function Logo() {
  return (
    <Link className="logo" href="/">
      <Image alt="" height={40} src={logo} width={40} />
      <span>
        <b>Hacoco</b> Advisory
      </span>
    </Link>
  );
}

type SiteShellProps = {
  /** Public path of this page, used to mark the current menu item. */
  path?: string;
  /** Pages with their own form keep "Share a brief" on the page. */
  hasForm?: boolean;
  /** Home opens on a dark wall, so its header is dark too. */
  darkHeader?: boolean;
  children: React.ReactNode;
};

export function SiteShell({ path, hasForm = false, darkHeader = false, children }: SiteShellProps) {
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <header className={darkHeader ? "site-header site-header--dark" : "site-header"}>
        <Logo />
        <nav aria-label="Main">
          {advisorySite.navigation.map((item) => (
            <Link
              aria-current={
                path === item.href ? "page" : path?.startsWith(`${item.href}/`) ? "true" : undefined
              }
              className="tap"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        {hasForm ? (
          <a className="button" href="#brief">
            Share a brief
          </a>
        ) : (
          <Link className="button" href="/contact#brief">
            Share a brief
          </Link>
        )}
      </header>
      <main id="content">{children}</main>
      <footer className="site-footer">
        <div>
          <Logo />
          <p>Hotel advisory in India</p>
        </div>
        <nav aria-label="Footer">
          {advisorySite.navigation.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div>
          <a href={`tel:${advisoryContact.phone}`}>{advisoryContact.phoneDisplay}</a>
          <a href={`mailto:${advisoryContact.email}`}>{advisoryContact.email}</a>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
        <div className="small">
          <p>{photographNote}</p>
          <p>
            © {new Date().getFullYear()} {advisoryContact.legalName}
          </p>
        </div>
      </footer>
    </>
  );
}
