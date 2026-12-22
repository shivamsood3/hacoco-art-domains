import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

import { Lift } from "@/components/invest/lift";
import { SmallMenu } from "@/components/invest/small-menu";

import mark from "../../../../public/images/advisory/hacoco-mark.png";
import aerial from "../../../../public/images/invest/baghpat-aerial.jpg";
import defenceColony from "../../../../public/images/invest/defence-colony.jpg";
import dubai from "../../../../public/images/invest/dubai-marina.jpg";
import goa from "../../../../public/images/invest/goa-house.jpg";
import janpath from "../../../../public/images/invest/janpath.jpg";
import jorBagh from "../../../../public/images/invest/jor-bagh.jpg";

// The boundary of the Baghpat land, in pixels of the aerial photograph.
// It starts and ends at the road.
const boundary =
  "475,642 522,630 614,444 584,437 622,349 655,361 729,206 1075,297 1520,417 1313,931 607,610 612,656 549,650 485,673";

const menu = [
  { label: "Land", href: "#land" },
  { label: "Delhi", href: "#delhi" },
  { label: "Goa and Dubai", href: "#away" },
  { label: "What we check", href: "#checks" },
  { label: "All properties", href: "/listings" },
];

const plots = [
  { acres: 67, place: "Jaipur", price: "₹100 crore", slug: "jaipur-rajasthan-67-acre-land" },
  { acres: 50, place: "Khekra, Baghpat", price: "Price on request", slug: "baghpat-khekra-50-acre-mixed-use-land" },
  { acres: 43, place: "Delhi Alwar Road", price: "Price on request", slug: "delhi-alwar-road-land-parcel" },
  { acres: 24, place: "Neemrana", price: "₹60 crore", slug: "neemrana-rajasthan-land" },
];

const landAreas = [
  { name: "Baghpat and Haridwar", slug: "baghpat-haridwar-belt" },
  { name: "Neemrana", slug: "neemrana-dmic" },
  { name: "Jewar", slug: "jewar-yeida-land" },
  { name: "Dehradun", slug: "dehradun-foothills" },
];

const checks = [
  { title: "The owner", copy: "Who owns it, and who has the right to sell it." },
  { title: "The papers", copy: "Title, revenue records, and what is still missing." },
  { title: "The way in", copy: "The road, the access and the boundary on the ground." },
  { title: "The use", copy: "What may be built there today, and what would need approval." },
  { title: "The price", copy: "What similar property sold for, and who might buy it from you later." },
];

const guides = [
  { title: "Buying land in North India", slug: "north-india-land-acquisition-growth-corridors" },
  { title: "Buying a home in South Delhi", slug: "south-delhi-property-investment-guide-defence-colony-gk-vasant-vihar" },
  { title: "Buying a second home in Goa", slug: "goa-real-estate-second-homes-villas-investment-guide" },
];

function Outline() {
  return (
    <svg aria-hidden="true" className="outline">
      <rect height="100%" pathLength={1} width="100%" />
    </svg>
  );
}

function Property({
  image,
  alt,
  name,
  detail,
  href,
  sizes,
}: {
  image: StaticImageData;
  alt: string;
  name: string;
  detail: string;
  href: string;
  sizes: string;
}) {
  return (
    <Link className="property" href={href}>
      <span className="photo">
        <Image alt={alt} placeholder="blur" sizes={sizes} src={image} />
        <Outline />
      </span>
      <h3>{name}</h3>
      <p>{detail}</p>
    </Link>
  );
}

function Wordmark() {
  return (
    <Link className="wordmark" href="/invest-preview">
      <Image alt="" height={36} src={mark} />
      <span>
        Invest With <b>Hacoco</b>
      </span>
    </Link>
  );
}

export default function InvestPreview() {
  const links = menu.map((item) => (
    <a href={item.href} key={item.href}>
      {item.label}
    </a>
  ));

  return (
    <>
      <header className="top">
        <Wordmark />
        <nav aria-label="Main">{links}</nav>
        <a className="button" href="#start">
          Tell us what you need
        </a>
        <SmallMenu>
          {links}
          <a href="#start">Contact</a>
        </SmallMenu>
      </header>

      <main id="content">
        <Lift>
          <div className="stage">
            <div className="map">
              <Image alt="Fields beside an expressway at Khekra, Baghpat, seen from above" className="around" fill placeholder="blur" priority quality={75} sizes="(max-width: 1000px) 138vw, 100vw" src={aerial} />
              <Image alt="" className="inside" fill placeholder="blur" priority quality={75} sizes="(max-width: 1000px) 138vw, 100vw" src={aerial} />
              <svg aria-hidden="true" viewBox="0 0 1565 1005">
                <polyline pathLength={1} points={boundary} />
              </svg>
            </div>
            <div className="opening">
              <h1>Land worth buying.</h1>
              <p>
                We find it and check it before you see it. Across North India, with homes in Delhi,
                Goa and Dubai.
              </p>
              <a className="button" href="#start">
                Tell us what you need
              </a>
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

        <section className="land" id="land">
          <div className="intro">
            <h2>Land, drawn to scale</h2>
            <p>Each square shows how big the plot is next to the others. It does not show its shape.</p>
          </div>
          <ul className="plots">
            {plots.map((plot) => (
              <li key={plot.slug}>
                <Link href={`/opportunities/${plot.slug}`}>
                  <span
                    className="square"
                    style={{ "--side": Math.sqrt(plot.acres).toFixed(3) } as React.CSSProperties}
                  >
                    <Outline />
                    <span>
                      <b>{plot.acres}</b> acres
                    </span>
                  </span>
                  <h3>{plot.place}</h3>
                  <p>{plot.price}</p>
                </Link>
              </li>
            ))}
          </ul>
          <div className="more-land">
            <p>
              Also for sale:{" "}
              <Link href="/opportunities/haridwar-dehradun-expressway-land">
                125 bigha on the Haridwar Dehradun Expressway
              </Link>{" "}
              and{" "}
              <Link href="/opportunities/madhapur-hyderabad-plot">
                a 600 sq yd plot in Madhapur, Hyderabad
              </Link>
              .
            </p>
            <nav aria-label="Where we look for land">
              <span>Where we look:</span>
              {landAreas.map((area) => (
                <Link href={`/markets/${area.slug}`} key={area.slug}>
                  {area.name}
                </Link>
              ))}
            </nav>
          </div>
        </section>

        <section className="delhi" id="delhi">
          <div className="delhi-left">
            <h2>Homes and buildings in Delhi</h2>
            <Property
              alt="Bungalow behind a gate covered in bougainvillea, B Block, Defence Colony"
              detail="Bungalow in B Block. Price on request."
              href="/opportunities/defence-colony-b-block-bungalow"
              image={defenceColony}
              name="Defence Colony"
              sizes="(max-width: 800px) 90vw, 38vw"
            />
          </div>
          <div className="delhi-right">
            <Property
              alt="White villa behind trees in Jor Bagh"
              detail="Villa. ₹70 crore."
              href="/opportunities/jor-bagh-villa"
              image={jorBagh}
              name="Jor Bagh"
              sizes="(max-width: 800px) 90vw, 50vw"
            />
            <div className="delhi-pair">
              <Property
                alt="Pink commercial building on a lane off Janpath"
                detail="Commercial building. Price on request."
                href="/opportunities/janpath-connaught-place-commercial-building"
                image={janpath}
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
            alt="Low house with a tiled roof under palm trees in Mandrem, Goa"
            detail="Three-bedroom villas in Anjuna and Siolim, from ₹3.25 crore."
            href="/markets/goa-villas"
            image={goa}
            name="Goa"
            sizes="(max-width: 800px) 90vw, 45vw"
          />
          <Property
            alt="Towers around the water at Dubai Marina"
            detail="A four-bedroom duplex in Dubai Marina. Price on request."
            href="/markets/dubai-property"
            image={dubai}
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

        <section className="read">
          <h2>Before you buy</h2>
          <ul>
            {guides.map((guide) => (
              <li key={guide.slug}>
                <Link href={`/market-intelligence/${guide.slug}`}>{guide.title}</Link>
              </li>
            ))}
            <li>
              <Link href="/family-offices">Buying for a family office</Link>
            </li>
          </ul>
        </section>

        <section className="start" id="start">
          <h2>Tell us what you want to buy.</h2>
          <p>The place, a rough budget and what it is for. That is enough to begin.</p>
          <div>
            <Link className="button" href="/contact">
              Send your requirement
            </Link>
            <a href="mailto:shiv@hacococapital.com">shiv@hacococapital.com</a>
          </div>
        </section>
      </main>

      <footer className="bottom">
        <Wordmark />
        <nav aria-label="Footer">
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/markets">Markets</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
        <p>Property details are checked again with the owner before any deal.</p>
      </footer>
    </>
  );
}
