import Image from "next/image";
import Link from "next/link";

import { RuledList } from "@/components/advisory/sections";
import { SiteShell } from "@/components/advisory/site-shell";
import { directors } from "@/lib/advisory-content";
import { advisoryLeads } from "@/lib/advisory-facts";
import { advisoryMetadata } from "@/lib/advisory-metadata";

export const metadata = advisoryMetadata({
  title: "About Us",
  description: advisoryLeads.about,
  path: "/about",
});

export default function AboutPage() {
  return (
    <SiteShell path="/about">
      <section className="hero">
        <h1>The people you will deal with</h1>
        <p className="lead">{advisoryLeads.about}</p>
      </section>

      <section className="follows">
        <ul className="people">
          {directors.map((director) => (
            <li key={director.name}>
              <Image
                alt={director.name}
                priority
                sizes="(max-width: 800px) 200px, 260px"
                src={director.image}
              />
              <h2 className="h3">{director.name}</h2>
              <p className="soft">Director</p>
              <p>{director.biography}</p>
              {director.linkedIn ? (
                <a
                  aria-label={`${director.name} on LinkedIn`}
                  className="tap"
                  href={director.linkedIn}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  LinkedIn
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      </section>

      <section className="split mist">
        <h2>How we work</h2>
        <div>
          <RuledList
            items={[
              "We define the decision, the timing and the parties before we start looking.",
              "We review the hotel business and the property together.",
              "After a first review you get a real next step or a clear no.",
            ]}
          />
          <p className="more">
            <Link className="button" href="/contact#brief">
              Share a brief
            </Link>
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
