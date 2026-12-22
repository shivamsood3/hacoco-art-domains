import Image from "next/image";

import { NextPage, Opening, Pair, Start, Steps, Terms } from "@/components/capital/sections";
import { capitalMetadata } from "@/lib/capital-metadata";
import { capitalPerson, clients, dealSteps, pages } from "@/lib/capital-pages";

import portrait from "../../../../../public/images/advisory/team/shivam-sood.jpg";

export const metadata = capitalMetadata({
  title: "About",
  description:
    "Hacoco Capital is the private transactions arm of Hacoco. Who we work with, who you speak to, and how we are paid.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Opening page={pages.about} />
      <Pair title="We start with the problem">
        <p className="large">
          Most brokers start with what is for sale. We start with what the buyer wants, what the
          owner needs and what the property can support. Then we decide who is worth speaking to.
        </p>
      </Pair>
      <Pair tint="capital" title="Who we work with">
        <Terms items={clients} />
      </Pair>
      <section className="person">
        <Image alt={capitalPerson.name} sizes="(max-width: 800px) 220px, 320px" src={portrait} />
        <div>
          <h2>You speak to {capitalPerson.name}</h2>
          <p>{capitalPerson.copy}</p>
          <p>
            <a href={capitalPerson.linkedIn} rel="noopener noreferrer" target="_blank">
              LinkedIn
            </a>
          </p>
        </div>
      </section>
      <Steps items={dealSteps} />
      <Pair title="How we are paid">
        <p className="large">
          It depends on the work. It may be an advisory fee, a brokerage, a retainer or a success
          fee. We agree the terms, and tell you about any conflict, before we begin.
        </p>
      </Pair>
      <Pair title="The rest of Hacoco">
        <dl>
          <div>
            <dt>
              <a href="https://www.investwithhacoco.com">Invest With Hacoco</a>
            </dt>
            <dd>Finding and buying homes, land and investment property.</dd>
          </div>
          <div>
            <dt>
              <a href="https://hacocoadvisory.com">Hacoco Advisory</a>
            </dt>
            <dd>Buying, selling, leasing and valuing hotels.</dd>
          </div>
        </dl>
      </Pair>
      <Start />
      <NextPage page={pages.capital} />
    </>
  );
}
