import { BriefSection, ServiceGrid } from "@/components/advisory/sections";
import { SiteShell } from "@/components/advisory/site-shell";
import { advisoryLeads } from "@/lib/advisory-facts";
import { advisoryMetadata } from "@/lib/advisory-metadata";

export const metadata = advisoryMetadata({
  title: "Hotel Advisory Services",
  description: advisoryLeads.services,
  path: "/hotel-advisory",
});

export default function ServicesPage() {
  return (
    <SiteShell hasForm path="/hotel-advisory">
      <section className="page-top">
        <h1>What we advise on</h1>
        <p className="lead">{advisoryLeads.services}</p>
      </section>
      <section className="services-index">
        <ServiceGrid leadWith="name" />
      </section>
      <BriefSection />
    </SiteShell>
  );
}
