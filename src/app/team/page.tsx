import type { Metadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { getSiteConfigFromHeaders } from "@/lib/hostname";
import { hacocoTeam } from "@/lib/team-content";

export async function generateMetadata(): Promise<Metadata> {
  const site = getSiteConfigFromHeaders(await headers());

  if (site.slug !== "advisory") return {};

  const title = "Hotel Advisory Team | Hacoco Advisory";
  const description = "Meet the director-led team behind Hacoco Advisory's hotel acquisition, development, M&A, valuation and on-ground advisory mandates.";

  return {
    title,
    description,
    alternates: { canonical: `https://${site.primaryDomain}/team` },
    openGraph: { title, description, type: "website", url: `https://${site.primaryDomain}/team` },
  };
}

export default async function TeamPage() {
  const site = getSiteConfigFromHeaders(await headers());
  if (site.slug !== "advisory") notFound();

  return (
    <main className="page-shell overflow-x-hidden">
      <div className="mx-auto max-w-7xl px-5 pb-16 sm:px-6 lg:px-8">
        <SiteHeader activePath="/team" site={site} />

        <section className="section-band section-band--elevated mt-8 grid gap-8 p-6 md:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
          <div>
            <p className="eyebrow">Director-Led Hotel Advisory</p>
            <h1 className="font-display copy-balance mt-5 max-w-3xl text-[3.5rem] leading-[0.9] text-[var(--textStrong)] md:text-[5.2rem]">The desk is run by people who stay close to the decision.</h1>
          </div>
          <p className="self-end max-w-2xl text-base leading-8 text-[var(--textMuted)]">Hotel mandates are reviewed, structured and progressed by accountable people with a clear view of the asset, the operating business, the counterparty and the transaction path.</p>
        </section>

        <section className="section-shell py-14" aria-label="Hacoco Advisory leadership">
          <div className="grid gap-5 md:grid-cols-3">
            {hacocoTeam.map((person) => (
              <article key={person.name} className="surface-card overflow-hidden">
                <div className="relative aspect-[4/3] bg-[var(--bgTint)]">
                  <Image alt={person.image.alt} className="h-full w-full object-cover" fill sizes="(max-width: 768px) 100vw, 33vw" src={person.image.src} />
                </div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-[0.18em] text-[var(--accentGold)]">{person.role}</p>
                  <h2 className="font-display mt-4 text-[2rem] leading-none text-[var(--textStrong)]">{person.name}</h2>
                  <p className="mt-4 text-sm leading-7 text-[var(--textMuted)]">{person.hotelFocus}</p>
                  {person.linkedIn ? <a className="mt-5 inline-flex text-xs font-semibold uppercase tracking-[0.18em] text-[var(--textStrong)]" href={person.linkedIn} rel="noopener noreferrer" target="_blank">LinkedIn profile</a> : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell grid gap-8 py-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">How Clients Work With Us</p>
            <h2 className="font-display mt-4 text-4xl leading-[0.95] text-[var(--textStrong)] md:text-5xl">Senior involvement from the first review.</h2>
          </div>
          <div className="section-band section-band--tint p-6 md:p-8">
            <p className="text-base leading-8 text-[var(--textMuted)]">Every mandate is handled directly by a director. There is no anonymous intake layer between a serious hotel requirement and the person responsible for assessing whether Hacoco can support it.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[["01", "Mandate first", "The decision, timing and counterparty are defined before sourcing begins."], ["02", "Operating context", "The hotel business and the real-estate asset are reviewed together."], ["03", "A clear answer", "A first review should produce a substantive next step or a clear no."]].map(([number, title, copy]) => (
                <article key={title} className="border-t border-subtle pt-4">
                  <span className="text-xs text-[var(--accentGold)]">{number}</span>
                  <h3 className="mt-3 text-base font-semibold text-[var(--textStrong)]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--textMuted)]">{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-band section-band--elevated flex flex-col gap-6 p-6 md:flex-row md:items-end md:justify-between md:p-8">
          <div>
            <p className="eyebrow">Hotel Mandate Desk</p>
            <h2 className="font-display mt-4 max-w-2xl text-4xl leading-[0.95] text-[var(--textStrong)] md:text-5xl">Bring the hotel decision, not just the brochure.</h2>
          </div>
          <Link className="primary-button" href="/#lead-form">Discuss a Hotel Mandate</Link>
        </section>

        <SiteFooter site={site} />
      </div>
    </main>
  );
}
