import Image from "next/image";
import Link from "next/link";

import { LeadForm } from "@/components/lead-form";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { hospitalityServices } from "@/lib/hospitality-content";
import type { SiteConfig } from "@/lib/site-config";

const hotelImages = {
  exterior: "/images/hospitality/hotel-exterior.png",
  lobby: "/images/hospitality/hotel-lobby.png",
} as const;

export function HotelStudioHome({ site }: { site: SiteConfig }) {
  const services = hospitalityServices.slice(0, 6);
  const focus = site.sections.whyHacoco;
  const process = site.sections.process;
  const faq = site.sections.faq;

  return (
    <main className="hotel-studio-page">
      <SiteHeader site={site} activePath="/" />

      <section className="hotel-studio-hero">
        <div className="hotel-studio-hero__content">
          <p className="hotel-studio-kicker">Hacoco Advisory / Hotel &amp; Hospitality</p>
          <h1>{site.hero.title}</h1>
          <p className="hotel-studio-hero__lede">{site.hero.description}</p>
          <div className="hotel-studio-actions">
            <a className="hotel-studio-button hotel-studio-button--bright" href="#lead-form">
              Discuss a hotel mandate <span aria-hidden="true">↗</span>
            </a>
            <a className="hotel-studio-text-link" href="#services">
              Explore the practice <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="hotel-studio-hero__visual">
          <Image
            alt={site.hero.image.alt}
            className="hotel-studio-image"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 52vw"
            src={hotelImages.exterior}
          />
          <div className="hotel-studio-hero__stamp">
            <span>01</span>
            <span>Hotel advisory</span>
            <span>India / Select markets</span>
          </div>
          <div className="hotel-studio-hero__caption">
            <span>THE HOTEL LENS</span>
            <strong>A building, a business, a market bet.</strong>
          </div>
        </div>

        <div className="hotel-studio-hero__rail" aria-label="Hotel advisory coverage">
          {site.hero.metrics.map((metric, index) => (
            <div key={metric.label}>
              <span>0{index + 1}</span>
              <strong>{metric.label}</strong>
            </div>
          ))}
          <div>
            <span>04</span>
            <strong>On-ground follow-through</strong>
          </div>
        </div>
      </section>

      <section className="hotel-studio-intro hotel-studio-section">
        <div className="hotel-studio-section-label">The practice</div>
        <div className="hotel-studio-intro__statement">
          <h2>Better hotel decisions happen when the asset and the operation are read together.</h2>
          <div className="hotel-studio-intro__copy">
            <p>
              Hacoco Advisory works with owners, investors, developers and operators on the moments that change a hotel&apos;s value: acquisition, sale, development, repositioning, M&amp;A and execution.
            </p>
            <p>
              The work is selective, practical and close to the facts on the ground. We bring the operating story, real-estate case, counterparty and transaction path into one conversation.
            </p>
          </div>
        </div>
      </section>

      <section className="hotel-studio-services hotel-studio-section" id="services">
        <div className="hotel-studio-section-label">Ways in</div>
        <div className="hotel-studio-services__body">
          <div className="hotel-studio-section-heading">
            <p className="hotel-studio-kicker">One desk / many decisions</p>
            <h2>Where the hotel question starts.</h2>
            <p>Choose the decision in front of you. We will help define the questions behind it.</p>
          </div>
          <div className="hotel-studio-service-list">
            {services.map((service, index) => (
              <Link key={service.slug} href={`/hotel-advisory/${service.slug}`} className="hotel-studio-service-row">
                <span className="hotel-studio-service-row__number">0{index + 1}</span>
                <span className="hotel-studio-service-row__title">{service.title}</span>
                <span className="hotel-studio-service-row__copy">{service.summary}</span>
                <span className="hotel-studio-service-row__arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="hotel-studio-split hotel-studio-section">
        <div className="hotel-studio-split__image">
          <Image
            alt="Hotel lobby with reception and lounge spaces"
            className="hotel-studio-image"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
            src={hotelImages.lobby}
          />
          <span className="hotel-studio-image-tag">02 / Operating context</span>
        </div>
        <div className="hotel-studio-split__content">
          <p className="hotel-studio-kicker">The hotel lens</p>
          <h2>{focus?.title ?? "A hotel decision is never only a property decision."}</h2>
          {focus?.paragraphs.slice(0, 2).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <Link className="hotel-studio-arrow-link" href="/hotel-advisory/hotel-advisory">See on-ground advisory <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="hotel-studio-principles hotel-studio-section">
        <div className="hotel-studio-section-label">The working model</div>
        <div className="hotel-studio-principles__grid">
          {[
            ["01", "The asset", "Physical condition, location, land, approvals and the real estate case."],
            ["02", "The operation", "Demand, rooms, F&B, operator logic, capex and the path to stabilisation."],
            ["03", "The transaction", "Counterparty, price, process, diligence and the decision that can actually close."],
          ].map(([number, title, copy]) => (
            <article key={title}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      {process ? (
        <section className="hotel-studio-process hotel-studio-section" id="process">
          <div className="hotel-studio-section-label">How we work</div>
          <div className="hotel-studio-process__body">
            <h2>{process.title}</h2>
            <div className="hotel-studio-process__steps">
              {process.steps.map((step, index) => (
                <article key={step.title}>
                  <span>0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="hotel-studio-quote">
        <div>
          <span>FIELD NOTE / HOTEL VALUE</span>
          <blockquote>“The operating story is not a footnote to the real-estate decision. It is where the decision starts.”</blockquote>
        </div>
        <p>Hacoco Advisory keeps the model, the building, the market and the people around the transaction in the same frame.</p>
      </section>

      {faq ? (
        <section className="hotel-studio-faq hotel-studio-section" id="faq">
          <div className="hotel-studio-section-label">Questions</div>
          <div className="hotel-studio-faq__body">
            <h2>{faq.title}</h2>
            <div>
              {faq.items.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}<span aria-hidden="true">+</span></summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="hotel-studio-enquiry hotel-studio-section" id="lead-form">
        <div className="hotel-studio-enquiry__heading">
          <p className="hotel-studio-kicker">Start with the mandate</p>
          <h2>Bring us the hotel decision that needs sharper context.</h2>
          <p>Buying, selling, developing, valuing or operating: a concise brief is enough to begin a direct conversation.</p>
        </div>
        <div className="hotel-studio-enquiry__form">
          <LeadForm site={site} />
        </div>
      </section>

      <SiteFooter site={site} />
    </main>
  );
}
