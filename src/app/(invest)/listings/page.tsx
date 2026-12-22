import Image from "next/image";
import Link from "next/link";

import { Plots } from "@/components/invest/plots";
import { PhotoBox, Properties, Start } from "@/components/invest/sections";
import { investMetadata, investSite } from "@/lib/invest-metadata";
import { photos } from "@/lib/invest-photos";
import { investorListings } from "@/lib/listings";

export const metadata = investMetadata({
  title: `Land Acquisition Mandates & Private Opportunities | ${investSite.brand.name}`,
  description:
    "Strategic land acquisition mandates across Baghpat, North India and growth corridors, followed by selected residential and commercial opportunities sourced through Hacoco.",
  path: "/listings",
});

const forSale = (kind: string) =>
  investorListings.filter((listing) => listing.kind === kind && listing.status !== "Sold");

export default function ListingsPage() {
  return (
    <>
      <div className="title">
        <h1>Land, homes and buildings for sale</h1>
        <nav aria-label="Jump to a place">
          <a href="#land">Land</a>
          <a href="#delhi">Delhi</a>
          <a href="#goa">Goa</a>
          <a href="#dubai">Dubai</a>
        </nav>
      </div>
      <Plots />
      <section className="for-sale tint" id="delhi">
        <h2>Delhi</h2>
        <Properties listings={forSale("delhi")} />
      </section>
      <section className="abroad" id="goa">
        <PhotoBox photo={photos.goa} sizes="(max-width: 800px) 90vw, 55vw" />
        <div>
          <h2>Goa</h2>
          <Properties listings={forSale("goa")} />
        </div>
      </section>
      <section className="abroad abroad--other" id="dubai">
        <PhotoBox photo={photos.dubai} sizes="(max-width: 800px) 90vw, 55vw" />
        <div>
          <h2>Dubai</h2>
          <Properties listings={forSale("dubai")} />
        </div>
      </section>
      <section className="sold">
        <Image alt={photos.sunderNagar.alt} placeholder="blur" sizes="(max-width: 800px) 90vw, 400px" src={photos.sunderNagar.image} />
        <div>
          <h2>Sold</h2>
          <p>
            <Link href="/opportunities/sunder-nagar-villa">Villa in Sunder Nagar</Link>
          </p>
        </div>
      </section>
      <Start
        copy="Some owners ask us not to publish. Tell us what you want, and we will say if we know of something."
        title="Not everything is on this page."
      />
    </>
  );
}
