import Image from "next/image";
import Link from "next/link";

import { Meet } from "@/components/capital/meet";
import { NextPage, Pair, Questions, Start, Steps, Terms } from "@/components/capital/sections";
import { SeoStructuredData } from "@/components/seo-structured-data";
import { capitalMetadata, capitalSite } from "@/lib/capital-metadata";
import {
  capitalPerson,
  capitalQuestions,
  deals,
  dealSteps,
  familyRules,
  pages,
} from "@/lib/capital-pages";

import portrait from "../../../../public/images/advisory/team/shivam-sood.jpg";
import mansion from "../../../../public/images/capital/mansion-front.jpg";

export const metadata = capitalMetadata({
  title: capitalSite.seo.title,
  description: capitalSite.seo.description,
  path: "",
});

export default function CapitalHome() {
  return (
    <>
      <SeoStructuredData site={capitalSite} />
      <Meet>
        <div className="half half--capital">
          <Image alt="Grand town house with its front door at the centre" className="whole" placeholder="blur" priority sizes="100vw" src={mansion} />
        </div>
        <div className="half half--property">
          <Image alt="" className="whole" placeholder="blur" priority sizes="100vw" src={mansion} />
        </div>
        <h1 className="meet-words">
          <span>Capital looking for property.</span> <span>Property looking for capital.</span>
        </h1>
        <p className="meet-line">We bring the two sides together.</p>
      </Meet>

      <section className="sides" aria-labelledby="sides-title">
        <h2 className="visually-hidden" id="sides-title">
          What we do for each side
        </h2>
        <div className="sides-heads">
          <Link href="/capital">If you have capital</Link>
          <Link href="/transactions">If you have a property</Link>
        </div>
        <ul>
          {deals.slice(0, 5).map((deal) => (
            <li key={deal.slug}>
              <h3>
                <Link href={`/strategies/${deal.slug}`}>{deal.name}</Link>
              </h3>
              <p className="for-capital">
                <b>If you have capital</b>
                {deal.capital}
              </p>
              <p className="for-property">
                <b>If you have a property</b>
                {deal.property}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="family">
        <Image alt={pages.family.alt} placeholder="blur" sizes="(max-width: 800px) 100vw, 50vw" src={pages.family.image} />
        <div>
          <h2>{pages.family.title}</h2>
          <p>{pages.family.intro} We agree four things first.</p>
          <Terms items={familyRules} />
          <Link className="onward" href="/family-offices">
            How we work with families
          </Link>
        </div>
      </section>

      <Steps items={dealSteps} />

      <section className="person">
        <Image alt={capitalPerson.name} sizes="(max-width: 800px) 220px, 320px" src={portrait} />
        <div>
          <h2>You speak to {capitalPerson.name}</h2>
          <p>{capitalPerson.copy}</p>
          <p>
            <Link href="/about">About Hacoco Capital</Link>
            <a href={capitalPerson.linkedIn} rel="noopener noreferrer" target="_blank">
              LinkedIn
            </a>
          </p>
        </div>
      </section>

      <Pair title="Common questions">
        <Questions items={capitalQuestions} />
        <p className="aside">
          Buying, selling or leasing a hotel?{" "}
          <a href="https://hacocoadvisory.com">Go to Hacoco Advisory</a>
        </p>
      </Pair>

      <Start />
      <NextPage page={pages.capital} />
    </>
  );
}
