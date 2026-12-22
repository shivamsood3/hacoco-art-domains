import Image from "next/image";
import Link from "next/link";

import {
  BriefSection,
  FaqSection,
  MandateList,
} from "@/components/advisory/sections";
import { LiftRide } from "@/components/advisory/lift-ride";
import { SiteShell } from "@/components/advisory/site-shell";
import { SeoStructuredData } from "@/components/seo-structured-data";
import { advisoryServices, directors, mandateSteps, photographNote } from "@/lib/advisory-content";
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
    <SiteShell darkHeader hasForm path="/">
      <SeoStructuredData site={advisorySite} />

      <LiftRide
        floors={advisoryServices.map(({ slug, name, question, image }) => ({
          slug,
          name,
          question,
          image: { src: image.src, position: image.position },
        }))}
        lobby={{ src: hero, position: "50% 50%" }}
      >
        <h1>Buying, selling or building a hotel in India?</h1>
        <p className="lead">{advisoryLeads.home}</p>
        <div className="actions">
          <a className="button" href="#brief">
            Share a brief
          </a>
          <a className="tap" href={`tel:${advisoryContact.phone}`}>
            Call {advisoryContact.phoneDisplay}
          </a>
        </div>
        <p className="ride-caption">
          Courtyard house in Kanadukathan, Tamil Nadu. {photographNote}
        </p>
      </LiftRide>

      <section className="key-board">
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
