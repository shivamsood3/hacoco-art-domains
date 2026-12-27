import Image from "next/image";
import Link from "next/link";

import {
  BriefSection,
  Directory,
  FaqSection,
} from "@/components/advisory/sections";
import { DealBoard } from "@/components/advisory/deals";
import { LiftRide } from "@/components/advisory/lift-ride";
import { SiteShell } from "@/components/advisory/site-shell";
import { SeoStructuredData } from "@/components/seo-structured-data";
import { advisoryServices, directors, mandateSteps } from "@/lib/advisory-content";
import { advisoryContact, advisoryHomeFaq, advisoryLeads } from "@/lib/advisory-facts";
import { advisoryMetadata, advisorySite } from "@/lib/advisory-metadata";
import { dealsPath, digests } from "@/lib/hotel-deals";

import hero from "../../../../public/images/advisory/lobby-green-marble.jpg";
import workingSession from "../../../../public/images/advisory/process-working-session.jpg";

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
        lobby={{ src: hero, position: "50% 60%" }}
      >
        <h1>Buying, selling or leasing a hotel in India?</h1>
        <p className="lead">{advisoryLeads.home}</p>
        <div className="actions">
          <a className="button" href="#brief">
            Share a brief
          </a>
          <a className="tap" href={`tel:${advisoryContact.phone}`}>
            Call {advisoryContact.phoneDisplay}
          </a>
        </div>
      </LiftRide>

      <section>
        <h2>Whichever side you are on</h2>
        <Directory />
        <p className="soft worked-on">
          Mandates we have worked on include a 135-key hotel in Rajasthan, land in Mussoorie, and
          hotels in Wayanad and Coorg. Names stay confidential.
        </p>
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
          alt="Two people working through printed papers at a table"
          sizes="(max-width: 800px) 115vw, 80vw"
          src={workingSession}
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

      <section className="split">
        <div>
          <h2>Latest hotel deals</h2>
          <p>Who bought, who signed, and what it means for owners and buyers.</p>
          <p className="more">
            <Link className="button" href={dealsPath}>
              See all hotel deals
            </Link>
          </p>
        </div>
        <DealBoard deals={digests[0].deals.slice(0, 3)} digest={digests[0]} />
      </section>

      <FaqSection items={advisoryHomeFaq} />
      <BriefSection withImage />
    </SiteShell>
  );
}
