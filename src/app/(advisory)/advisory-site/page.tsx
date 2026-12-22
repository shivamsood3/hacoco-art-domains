import Image from "next/image";
import Link from "next/link";

import {
  BriefSection,
  FaqSection,
  MandateList,
  ServiceGrid,
} from "@/components/advisory/sections";
import { SiteShell } from "@/components/advisory/site-shell";
import { SeoStructuredData } from "@/components/seo-structured-data";
import { directors, mandateSteps, photographNote } from "@/lib/advisory-content";
import { advisoryContact, advisoryHomeFaq, advisoryLeads } from "@/lib/advisory-facts";
import { mandates } from "@/lib/advisory-mandates";
import { advisoryMetadata, advisorySite } from "@/lib/advisory-metadata";

import hero from "../../../../public/images/advisory/hero-chettinad-courtyard.jpg";
import floorPlan from "../../../../public/images/advisory/process-floor-plan.jpg";

export const metadata = advisoryMetadata({
  title: "Hotel Advisory in India",
  description: advisoryLeads.home,
  path: "",
});

export default function AdvisoryHomePage() {
  return (
    <SiteShell hasForm path="/">
      <SeoStructuredData site={advisorySite} />

      <section className="hero">
        <h1>Buying, selling or building a hotel in India?</h1>
        <div>
          <p className="lead">{advisoryLeads.home}</p>
          <div className="actions">
            <a className="button" href="#brief">
              Share a brief
            </a>
            <a className="tap" href={`tel:${advisoryContact.phone}`}>
              Call {advisoryContact.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
      <Image
        alt="Tiled roofs and an arched gallery around the courtyard of a Chettinad house"
        className="wide-image"
        priority
        quality={65}
        sizes="(max-width: 800px) 165vw, 100vw"
        src={hero}
        style={{ objectPosition: "50% 48%" }}
      />
      <p className="caption">
        Courtyard house in Kanadukathan, Tamil Nadu. {photographNote}
      </p>

      <section>
        <h2 className="intro">The questions we start with</h2>
        <ServiceGrid leadWith="question" />
      </section>

      <section className="split follows">
        <div>
          <h2>Mandates</h2>
          <p className="soft">
            Some of the hotel and land mandates we have worked on. Names stay confidential.
          </p>
        </div>
        <MandateList items={mandates} />
      </section>

      <section className="mist">
        <h2 className="people-heading">You deal with a director</h2>
        <ul className="people">
          {directors.map((director) => (
            <li key={director.name}>
              <Image
                alt={director.name}
                sizes="(max-width: 800px) 200px, 260px"
                src={director.image}
              />
              <h3>{director.name}</h3>
              <p>{director.summary}</p>
            </li>
          ))}
        </ul>
        <p className="more">
          <Link className="tap" href="/about">
            More about the directors
          </Link>
        </p>
      </section>

      <section className="process">
        <Image
          alt="Hotel floor plan with drafting pencils and tape"
          sizes="(max-width: 800px) 115vw, 75vw"
          src={floorPlan}
        />
        <div>
          <h2>How a mandate runs</h2>
          <ol>
            {mandateSteps.map((step, index) => (
              <li key={step.title}>
                <h3>
                  {index + 1}. {step.title}
                </h3>
                <p>{step.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqSection items={advisoryHomeFaq} />
      <BriefSection withImage />
    </SiteShell>
  );
}
