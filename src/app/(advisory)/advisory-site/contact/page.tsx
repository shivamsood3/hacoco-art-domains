import { BriefSection } from "@/components/advisory/sections";
import { SiteShell } from "@/components/advisory/site-shell";
import { advisoryContact, advisoryLeads } from "@/lib/advisory-facts";
import { advisoryMetadata } from "@/lib/advisory-metadata";

export const metadata = advisoryMetadata({
  title: "Contact Us",
  description: advisoryLeads.contact,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <SiteShell hasForm path="/contact">
      <section className="page-top">
        <h1>Talk to a director</h1>
        <p className="lead">{advisoryLeads.contact}</p>
        <div className="contact-links">
          <a className="tap" href={`tel:${advisoryContact.phone}`}>
            {advisoryContact.phoneDisplay}
          </a>
          <a className="tap" href={advisoryContact.whatsApp}>
            WhatsApp
          </a>
          <a className="tap" href={`mailto:${advisoryContact.email}`}>
            {advisoryContact.email}
          </a>
          <a className="tap" href={`mailto:${advisoryContact.secondEmail}`}>
            {advisoryContact.secondEmail}
          </a>
        </div>
      </section>
      <BriefSection withImage />
    </SiteShell>
  );
}
