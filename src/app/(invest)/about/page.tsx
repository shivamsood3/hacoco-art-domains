import Image from "next/image";

import { PhotoBox, ReadNext, Start } from "@/components/invest/sections";
import { investMetadata, investSite } from "@/lib/invest-metadata";
import { photos } from "@/lib/invest-photos";

import abhiroop from "../../../../public/images/team/abhiroop-bhattacharjee.jpg";
import narinder from "../../../../public/images/team/narinder-k-sood.jpg";
import shivam from "../../../../public/images/team/shivam-sood.jpg";

export const metadata = investMetadata({
  title: `About Us | ${investSite.brand.name}`,
  description:
    "About Hacoco, a private real estate investment and acquisition desk sourcing residential, land and investment opportunities.",
  path: "/about",
});

const facts = [
  ["Who we work with", "Families, founders, NRIs and private investors who want discretion and a clear answer. Companies and developers who need land."],
  ["Where we work", "South Delhi, Delhi NCR, land in North India, Goa and Dubai. We also help with company setup in Dubai and, now and then, a property further away."],
  ["What you get from us", "What similar property sells for, how serious the seller is, what the papers say, what it costs to keep, and who might buy it from you later."],
  ["How we are paid", "It depends on the work and the deal. We agree the fee openly before we begin."],
  ["What we do not do", "We do not give legal, tax, mortgage or regulatory advice. We work with the professionals you appoint."],
];

const team = [
  { name: "Narinder K Sood", image: narinder, copy: "Reviews each deal, and the standards it has to meet, before it goes forward." },
  { name: "Abhiroop Bhattacharjee", image: abhiroop, copy: "Works out how a deal is put together, and the order in which the papers and steps should come." },
  { name: "Shivam Sood", image: shivam, copy: "Finds property, understands what buyers need, and looks after the relationship.", linkedIn: "https://www.linkedin.com/in/shivamso/" },
];

export default function AboutPage() {
  return (
    <>
      <div className="head">
        <div>
          <h1>We don&apos;t send lists. We build short ones.</h1>
          <p>
            Hacoco finds, checks and helps you buy land, homes and commercial property in Delhi,
            North India, Goa and Dubai.
          </p>
        </div>
        <PhotoBox photo={photos.jorBagh} priority sizes="(max-width: 1000px) 90vw, 55vw" />
      </div>
      <section className="before">
        <h2>There is plenty of property. There is less good information.</h2>
        <div>
          <p>
            A property website starts with what is for sale. We start with you: the place, the
            budget, what it is for, how long you will keep it, and what would make you say no.
          </p>
          <p>
            Then we look, through owners, developers, local agents and our own fieldwork. We check
            the property, the seller, the price and the papers before we ask for your time.
          </p>
        </div>
      </section>
      <section className="team">
        <h2>The people you deal with</h2>
        <ul>
          {team.map((person) => (
            <li key={person.name}>
              <Image alt={person.name} placeholder="blur" sizes="(max-width: 800px) 40vw, 320px" src={person.image} />
              <div>
                <h3>{person.name}</h3>
                <p>{person.copy}</p>
                {person.linkedIn ? (
                  <a href={person.linkedIn} rel="noopener noreferrer" target="_blank">
                    LinkedIn
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="terms tint">
        <h2>Plain answers</h2>
        <dl>
          {facts.map(([title, copy]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{copy}</dd>
            </div>
          ))}
        </dl>
      </section>
      <ReadNext pages={["/services", "/markets", "/listings"]} title="See what we do" />
      <Start />
    </>
  );
}
