import Image from "next/image";
import Link from "next/link";

import { Boundary, Outline } from "@/components/invest/drawings";
import { Lift } from "@/components/invest/lift";
import { Plots } from "@/components/invest/plots";
import { Questions, ReadNext, Start } from "@/components/invest/sections";
import { SeoStructuredData } from "@/components/seo-structured-data";
import { articles } from "@/lib/articles";
import { marketPlans } from "@/lib/invest-content";
import { investMetadata, investSite } from "@/lib/invest-metadata";
import { photos, type Photo } from "@/lib/invest-photos";

export const metadata = investMetadata({
  title: investSite.seo.title,
  description: investSite.seo.description,
  keywords: investSite.seo.keywords,
  path: "",
});

const landAreas = ["baghpat-haridwar-belt", "neemrana-dmic", "jewar-yeida-land", "dehradun-foothills"];

const checks = [
  { title: "The owner", copy: "Who owns it, and who has the right to sell it." },
  { title: "The papers", copy: "Title, revenue records, and what is still missing." },
  { title: "The way in", copy: "The road, the access and the boundary on the ground." },
  { title: "The use", copy: "What may be built there today, and what would need approval." },
  { title: "The price", copy: "What similar property sold for, and who might buy it from you later." },
];

function Property({
  photo,
  name,
  detail,
  href,
  sizes,
}: {
  photo: Photo;
  name: string;
  detail: string;
  href: string;
  sizes: string;
}) {
  return (
    <Link className="property" href={href}>
      <span className="photo">
        <Image alt={photo.alt} placeholder="blur" sizes={sizes} src={photo.image} />
        <Outline />
      </span>
      <h3>{name}</h3>
      <p>{detail}</p>
    </Link>
  );
}

export default function HomePage() {
  return (
    <>
      <SeoStructuredData site={investSite} />
      <Lift>
        <div className="stage">
          <div className="map">
            <Image alt={photos.aerial.alt} className="around" fill placeholder="blur" priority quality={75} sizes="(max-width: 1000px) 138vw, 100vw" src={photos.aerial.image} />
            <Image alt="" className="inside" fill placeholder="blur" priority quality={75} sizes="(max-width: 1000px) 138vw, 100vw" src={photos.aerial.image} />
            <Boundary />
          </div>
          <div className="opening">
            <h1>Land worth buying.</h1>
            <p>
              We find it and check it before you see it. Across North India, with homes in Delhi,
              Goa and Dubai.
            </p>
            <Link className="button" href="/contact">
              Tell us what you need
            </Link>
          </div>
          <div className="facts">
            <h2>50 acres in Khekra, Baghpat</h2>
            <dl>
              <div>
                <dt>Road</dt>
                <dd>On the national highway, near the Delhi Dehradun expressway</dd>
              </div>
              <div>
                <dt>Use</dt>
                <dd>Mixed use under the master plan, subject to approvals</dd>
              </div>
              <div>
                <dt>Terms</dt>
                <dd>Buy it outright, or develop it together</dd>
              </div>
            </dl>
            <Link href="/opportunities/baghpat-khekra-50-acre-mixed-use-land">
              See this land
            </Link>
          </div>
        </div>
      </Lift>

      <Plots>
        <nav aria-label="Where we look for land">
          <span>Where we look:</span>
          {landAreas.map((slug) => (
            <Link href={`/markets/${slug}`} key={slug}>
              {marketPlans[slug].short}
            </Link>
          ))}
        </nav>
      </Plots>

      <section className="delhi" id="delhi">
        <div className="delhi-left">
          <h2>Homes and buildings in Delhi</h2>
          <Property
            detail="Bungalow in B Block. Price on request."
            href="/opportunities/defence-colony-b-block-bungalow"
            photo={photos.defenceColony}
            name="Defence Colony"
            sizes="(max-width: 800px) 90vw, 38vw"
          />
        </div>
        <div className="delhi-right">
          <Property
            detail="Villa. ₹70 crore."
            href="/opportunities/jor-bagh-villa"
            photo={photos.jorBagh}
            name="Jor Bagh"
            sizes="(max-width: 800px) 90vw, 50vw"
          />
          <div className="delhi-pair">
            <Property
              detail="Commercial building. Price on request."
              href="/opportunities/janpath-connaught-place-commercial-building"
              photo={photos.janpath}
              name="Janpath"
              sizes="(max-width: 800px) 90vw, 24vw"
            />
            <ul className="unseen">
              <li>
                <Link href="/opportunities/golf-links-freehold-plot">
                  <h3>Golf Links</h3>
                  <p>375 sq yd freehold plot</p>
                </Link>
              </li>
              <li>
                <Link href="/opportunities/panchsheel-park-800-sq-yd-new-build">
                  <h3>Panchsheel Park</h3>
                  <p>New home on an 800 sq yd plot</p>
                </Link>
              </li>
              <li>
                <Link href="/listings">
                  <h3>All properties</h3>
                  <p>Land, homes and buildings</p>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="away" id="away">
        <h2>Further from Delhi</h2>
        <Property
          detail="Three-bedroom villas in Anjuna and Siolim, from ₹3.25 crore."
          href="/markets/goa-villas"
          photo={photos.goa}
          name="Goa"
          sizes="(max-width: 800px) 90vw, 45vw"
        />
        <Property
          detail="A four-bedroom duplex in Dubai Marina. Price on request."
          href="/markets/dubai-property"
          photo={photos.dubai}
          name="Dubai"
          sizes="(max-width: 800px) 90vw, 45vw"
        />
        <p className="note">These two photos show the area, not the homes for sale.</p>
      </section>

      <section className="checks" id="checks">
        <div>
          <h2>What we check before you see it</h2>
          <p>You get a short list with the reasons, including the reasons to walk away.</p>
        </div>
        <dl>
          {checks.map((check) => (
            <div key={check.title}>
              <dt>{check.title}</dt>
              <dd>{check.copy}</dd>
            </div>
          ))}
        </dl>
        <p className="note">
          Your own lawyers, valuers and tax advisers still do their work. We line it up with them.
        </p>
      </section>

      <ReadNext articles={articles.slice(0, 3).map(({ slug }) => slug)} pages={["/family-offices"]} title="Before you buy" />

      <section className="asked">
        <h2>{investSite.sections.faq!.title}</h2>
        <Questions items={investSite.sections.faq!.items} />
      </section>

      <Start />
    </>
  );
}
