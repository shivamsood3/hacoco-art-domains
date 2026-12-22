import { AdvisoryEdition } from "./advisory-edition";
import Image from "next/image";
import Link from "next/link";

import { LeadForm } from "@/components/lead-form";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import {
  hospitalityAssetTypes,
  hospitalityFaq,
  hospitalityServices,
  type HospitalityService,
} from "@/lib/hospitality-content";
import type { SiteConfig } from "@/lib/site-config";

const hotelImages = {
  exterior: "/images/hospitality/hotel-exterior.png",
  lobby: "/images/hospitality/hotel-lobby.png",
} as const;

export function HotelAdvisoryPage({
  site,
  service,
}: {
  site: SiteConfig;
  service?: HospitalityService;
}) {
  if(site.slug==='advisory' && site.vertical==='real-estate') return <AdvisoryEdition site={site} page={service?'service':'hub'} service={service}/>;
  return (
    <main className="page-shell overflow-x-hidden">
      <div className="mx-auto max-w-7xl px-5 pb-16 sm:px-6 lg:px-8">
        <SiteHeader site={site} activePath="/hotel-advisory" />
        {service ? <ServiceDetail service={service} /> : <ServiceHub />}
        <SiteFooter site={site} />
      </div>
    </main>
  );
}

function ServiceHub() {
  return (
    <>
      <section className="section-band section-band--elevated mt-8 grid gap-8 overflow-hidden p-6 md:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:p-10">
        <div className="flex flex-col justify-center">
          <p className="eyebrow">Hotel &amp; Hospitality Practice</p>
          <h1 className="font-display copy-balance mt-5 max-w-3xl text-[3.4rem] leading-[0.9] text-[var(--textStrong)] md:text-[5.2rem]">
            Hotel advisory for the decisions that shape value.
          </h1>
          <p className="lede mt-6 max-w-2xl">
            Hacoco Advisory works with owners, investors, developers and operators across hotel acquisition, sale, greenfield and brownfield development, M&amp;A, valuation and on-ground execution.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link className="primary-button" href="/#lead-form">
              Discuss a Hotel Mandate
            </Link>
            <Link className="secondary-button" href="/team">
              Meet the Team
            </Link>
          </div>
        </div>
        <div className="gallery-frame relative min-h-[28rem] overflow-hidden">
          <Image
            alt="Hotel lobby with reception and lounge spaces"
            className="h-full w-full object-cover"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
            src={hotelImages.lobby}
          />
          <div className="absolute inset-x-5 bottom-5 bg-[#10231e]/90 p-5 text-white backdrop-blur-sm">
            <p className="text-xs uppercase tracking-[0.22em] text-[#d8bb7c]">The hotel lens</p>
            <p className="mt-3 max-w-lg font-display text-3xl leading-none">
              Operating context belongs in the transaction conversation.
            </p>
          </div>
        </div>
      </section>

      <section className="section-shell py-14" id="services">
        <SectionHeading
          eyebrow="Hospitality Services"
          title="One practice for buy-side, sell-side and on-ground decisions."
          description="The work is mandate-led and selective. It can begin with a hotel, a project, a portfolio or a specific transaction problem."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {hospitalityServices.map((item, index) => (
            <Link
              key={item.slug}
              className="surface-card group p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(49,42,33,0.12)]"
              href={`/hotel-advisory/${item.slug}`}
            >
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--accentGold)]">
                0{index + 1} / {item.eyebrow}
              </p>
              <h2 className="font-display mt-5 text-[2rem] leading-[0.95] text-[var(--textStrong)]">
                {item.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-[var(--textMuted)]">{item.summary}</p>
              <span className="mt-6 inline-flex text-xs font-semibold uppercase tracking-[0.18em] text-[var(--textStrong)]">
                View service
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-shell grid gap-8 py-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">Asset Coverage</p>
          <h2 className="font-display mt-4 max-w-xl text-4xl leading-[0.95] text-[var(--textStrong)] md:text-5xl">
            Hotels of different formats, sizes and stages.
          </h2>
        </div>
        <div className="section-band section-band--tint p-6 md:p-8">
          <p className="text-base leading-8 text-[var(--textMuted)]">
            The mandate is defined by the transaction case, not by a single key-count threshold. We can review operating hotels, resorts, boutique assets, serviced apartments, incomplete projects and hospitality-led mixed-use opportunities when the information and counterparty are credible.
          </p>
          <ul className="mt-6 grid gap-3 text-sm font-medium text-[var(--textStrong)] sm:grid-cols-2">
            {hospitalityAssetTypes.map((item) => (
              <li key={item} className="border-t border-subtle pt-3">{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-shell py-14" id="process">
        <SectionHeading
          eyebrow="How We Work"
          title="From hotel brief to a decision that can withstand questions."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            ["01", "Define", "Clarify whether the mandate is acquisition, sale, development, M&A, valuation or execution support."],
            ["02", "Screen", "Test the asset, business plan, real-estate case, counterparty and information quality before time is spent."],
            ["03", "Progress", "Coordinate diligence, specialists, counterparties and decisions through the next credible transaction step."],
          ].map(([number, title, copy]) => (
            <article key={title} className="surface-card-soft p-6">
              <p className="text-sm text-[var(--accentGold)]">{number}</p>
              <h3 className="mt-4 text-xl font-semibold text-[var(--textStrong)]">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--textMuted)]">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell py-14" id="faq">
        <SectionHeading eyebrow="Hotel Advisory FAQ" title="Questions hotel owners and investors ask first." />
        <div className="mt-8 space-y-3">
          {hospitalityFaq.map((item) => (
            <details key={item.question} className="surface-card px-5 py-4">
              <summary className="cursor-pointer list-none text-base font-medium text-[var(--textStrong)]">{item.question}</summary>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--textMuted)]">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <LeadFormSection />
    </>
  );
}

function ServiceDetail({ service }: { service: HospitalityService }) {
  return (
    <>
      <section className="section-band section-band--elevated mt-8 grid gap-8 p-6 md:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-10">
        <div>
          <p className="eyebrow">{service.eyebrow}</p>
          <h1 className="font-display copy-balance mt-5 max-w-3xl text-[3.4rem] leading-[0.9] text-[var(--textStrong)] md:text-[5.2rem]">{service.title}</h1>
          <p className="lede mt-6 max-w-2xl">{service.summary}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link className="primary-button" href="/#lead-form">Discuss this mandate</Link>
            <Link className="secondary-button" href="/hotel-advisory">All hotel services</Link>
          </div>
        </div>
        <div className="gallery-frame relative min-h-[24rem] overflow-hidden">
          <Image
            alt="Hotel exterior with a landscaped arrival court"
            className="h-full w-full object-cover"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            src={service.slug === "hotel-sales" || service.slug === "hotel-valuation" ? hotelImages.lobby : hotelImages.exterior}
          />
        </div>
      </section>

      <section className="section-shell grid gap-10 py-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">The Mandate</p>
          <h2 className="font-display mt-4 text-4xl leading-[0.95] text-[var(--textStrong)] md:text-5xl">{service.intro}</h2>
        </div>
        <div className="space-y-8">
          <InfoBlock title="Who it is for" copy={service.idealFor} />
          <InfoList title="Scope can include" items={service.scope} />
          <InfoList title="Questions we help organise" items={service.diligence} />
          <InfoList title="Useful outcomes" items={service.outcomes} />
        </div>
      </section>

      <section className="section-shell py-14">
        <SectionHeading eyebrow="Questions" title="A better first conversation starts with the right questions." />
        <div className="mt-8 space-y-3">
          {service.faq.map((item) => (
            <details key={item.question} className="surface-card px-5 py-4">
              <summary className="cursor-pointer list-none text-base font-medium text-[var(--textStrong)]">{item.question}</summary>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--textMuted)]">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <LeadFormSection />
    </>
  );
}

function LeadFormSection() {
  return (
    <section className="section-shell py-14" id="lead-form">
      <div className="section-band section-band--tint grid gap-10 p-6 md:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
        <div className="max-w-xl">
          <p className="eyebrow">Hotel Mandate Desk</p>
          <h2 className="font-display mt-4 text-4xl leading-[0.95] text-[var(--textStrong)] md:text-5xl">Start with the hotel, the decision and the timing.</h2>
          <p className="mt-5 text-base leading-8 text-[var(--textMuted)]">A concise brief helps us understand the asset, your role and where the advisory work should begin.</p>
        </div>
        <LeadForm site={hotelSiteForForm} />
      </div>
    </section>
  );
}

const hotelSiteForForm = {
  form: {
    eyebrow: "Hotel Mandate",
    title: "Share your hotel brief",
    description: "For owners, investors, developers, operators and authorised advisers seeking hotel acquisition, sale or advisory support.",
    submitLabel: "Send Hotel Brief",
    leadTag: "ADV-LEAD" as const,
    fields: [
      { name: "name", label: "Name", type: "text" as const, required: true, placeholder: "Your full name" },
      { name: "email", label: "Email", type: "email" as const, required: true, placeholder: "name@example.com" },
      { name: "phone", label: "Phone", type: "tel" as const, required: true, placeholder: "+91 / +1 / +44" },
      { name: "company", label: "Company", type: "text" as const, required: true, placeholder: "Company or ownership entity" },
      { name: "mandateType", label: "What do you need help with?", type: "select" as const, required: true, options: ["Acquisition", "Sale or disposition", "Greenfield development", "Brownfield acquisition or repositioning", "M&A", "Valuation or feasibility", "On-ground advisory", "Other"] },
      { name: "role", label: "Your role", type: "select" as const, required: true, options: ["Owner", "Investor or family office", "Developer", "Operator or hotel company", "Advisor or mandate holder", "Other"] },
      { name: "location", label: "Hotel location", type: "text" as const, required: true, placeholder: "City, state or market", fullWidth: true },
      { name: "asset", label: "Asset or project", type: "text" as const, placeholder: "Hotel name, key count, stage or brief", fullWidth: true },
      { name: "notes", label: "Tell us about the mandate", type: "textarea" as const, placeholder: "Timing, transaction objective, operating context and the decision you need to make.", fullWidth: true },
    ],
  },
  success: {
    eyebrow: "Hotel Brief Received",
    title: "Your mandate is with the advisory desk.",
    message: "A member of Hacoco Advisory will review the hotel, your role and the decision required before responding with an appropriate next step.",
  },
  primaryDomain: "hacocoadvisory.com",
  brand: { name: "Hacoco Advisory" },
  vertical: "real-estate" as const,
} as SiteConfig;

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="font-display copy-balance mt-4 max-w-3xl text-4xl leading-[0.95] text-[var(--textStrong)] md:text-5xl">{title}</h2>
      </div>
      {description ? <p className="max-w-xl text-base leading-7 text-[var(--textMuted)]">{description}</p> : null}
    </div>
  );
}

function InfoBlock({ title, copy }: { title: string; copy: string }) {
  return (
    <div className="surface-card-tint p-6">
      <h3 className="text-lg font-semibold text-[var(--textStrong)]">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-[var(--textMuted)]">{copy}</p>
    </div>
  );
}

function InfoList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-lg font-semibold text-[var(--textStrong)]">{title}</h3>
      <ul className="mt-3 divide-y divide-[var(--borderSubtle)] border-y border-[var(--borderSubtle)]">
        {items.map((item) => <li key={item} className="py-3 text-sm leading-6 text-[var(--textMuted)]">{item}</li>)}
      </ul>
    </div>
  );
}
