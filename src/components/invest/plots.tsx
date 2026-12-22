import Link from "next/link";

import { getInvestorListing, investorListings, listingHref } from "@/lib/listings";

import { Outline } from "./drawings";

const plots = investorListings
  .filter((listing) => listing.kind === "land" && listing.plot?.unit === "acres")
  .sort((a, b) => b.plot!.amount - a.plot!.amount);
const haridwar = getInvestorListing("haridwar-dehradun-expressway-land")!;
const madhapur = getInvestorListing("madhapur-hyderabad-plot")!;

/** The plots for sale as squares, each the right size next to the others. */
export function Plots({ children }: { children?: React.ReactNode }) {
  return (
    <section className="land" id="land">
      <div className="intro">
        <h2>Land, drawn to scale</h2>
        <p>Each square shows how big the plot is next to the others. It does not show its shape.</p>
      </div>
      <ul className="plots">
        {plots.map((listing) => (
          <li key={listing.slug}>
            <Link href={listingHref(listing)}>
              <span
                className="square"
                style={{ "--side": Math.sqrt(listing.plot!.amount).toFixed(3) } as React.CSSProperties}
              >
                <Outline />
                <span>
                  <b>{listing.plot!.amount}</b> acres
                </span>
              </span>
              <h3>{listing.short}</h3>
              <p>{listing.price}</p>
            </Link>
          </li>
        ))}
      </ul>
      <div className="more-land">
        <p>
          Also for sale: <Link href={listingHref(haridwar)}>{haridwar.name}</Link> and{" "}
          <Link href={listingHref(madhapur)}>a {madhapur.name}</Link>.
        </p>
        {children}
      </div>
    </section>
  );
}
