import Image from "next/image";
import Link from "next/link";

import { Outline, PlaceMap } from "@/components/invest/drawings";
import { Start } from "@/components/invest/sections";
import { marketPlans, places } from "@/lib/invest-content";
import { investMetadata, investSite } from "@/lib/invest-metadata";

export const metadata = investMetadata({
  title: `Real Estate Markets | ${investSite.brand.name}`,
  description:
    "Hacoco market dossiers for South Delhi homes, Delhi NCR off plan, Dubai property, Goa villas, North India land corridors and selected diversification markets.",
  path: "/markets",
});

const land = ["baghpat-haridwar-belt", "jewar-yeida-land", "neemrana-dmic", "dehradun-foothills"];
const homes = ["south-delhi-homes", "delhi-ncr-off-plan", "goa-villas", "dubai-property", "france-vineyards"];

export default function MarketsPage() {
  return (
    <>
      <div className="head">
        <div>
          <h1>Where we look</h1>
          <p>
            Mostly within a few hours of Delhi, because land has to be walked. Then Goa, Dubai and,
            now and then, France.
          </p>
          <nav aria-label="Land markets" className="place-links">
            {land.map((slug) => (
              <Link href={`/markets/${slug}`} key={slug}>
                {marketPlans[slug].name}
              </Link>
            ))}
          </nav>
        </div>
        <PlaceMap marked={(Object.keys(places) as Array<keyof typeof places>).filter((name) => name !== "Delhi")} />
      </div>
      <section className="markets">
        {homes.map((slug, index) => {
          const { photo, name, intro } = marketPlans[slug];
          return (
            <Link className="property" href={`/markets/${slug}`} key={slug}>
              <span className="photo">
                <Image
                  alt={photo!.alt}
                  placeholder="blur"
                  sizes={index === 0 ? "(max-width: 800px) 90vw, 58vw" : "(max-width: 800px) 90vw, 42vw"}
                  src={photo!.image}
                />
                <Outline />
              </span>
              <h2>{name}</h2>
              <p>{intro}</p>
            </Link>
          );
        })}
      </section>
      <Start
        copy="Tell us the budget, how long you will hold it and what it is for. We will say which place fits, or that none does."
        title="Which place suits you?"
      />
    </>
  );
}
