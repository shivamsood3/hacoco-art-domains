import Link from "next/link";

import { SiteShell } from "@/components/advisory/site-shell";

export default function AdvisoryNotFound() {
  return (
    <SiteShell>
      <section className="page-top missing">
        <h1>That page is not here</h1>
        <p className="lead">The address may have changed.</p>
        <div className="contact-links">
          <Link className="tap" href="/">
            Home
          </Link>
          <Link className="tap" href="/hotel-advisory">
            Services
          </Link>
          <Link className="tap" href="/contact">
            Contact
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
