import Link from "next/link";

import { Start } from "@/components/invest/sections";
import { servicePlans } from "@/lib/invest-content";
import { investMetadata, investSite } from "@/lib/invest-metadata";

export const metadata = investMetadata({
  title: `Real Estate Investment Services | ${investSite.brand.name}`,
  description:
    "Hacoco real estate investment services across South Delhi homes, Delhi NCR off plan, Dubai property, Dubai free zone setup, Goa villas, North India land and selected international diversification.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <div className="title">
        <h1>What we help you buy</h1>
        <p>
          Start with what you need it for. We find the options, check them, and stay with you until
          the purchase is done.
        </p>
      </div>
      <ul className="layout-plan">
        {Object.entries(servicePlans).map(([slug, plan]) => (
          <li key={slug}>
            <Link href={`/services/${slug}`}>
              <h2>{plan.short}</h2>
              <p>{plan.intro}</p>
            </Link>
          </li>
        ))}
      </ul>
      <Start
        copy="Tell us the budget, what it is for, how long you will hold it and what you will not accept. We can work out the place together."
        title="Not sure which one?"
      />
    </>
  );
}
