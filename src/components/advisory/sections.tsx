import Image from "next/image";
import Link from "next/link";

import { type AdvisoryService, advisoryServices } from "@/lib/advisory-content";
import type { Mandate } from "@/lib/advisory-mandates";
import type { FaqItem } from "@/lib/site-config";

import twoChairs from "../../../public/images/advisory/contact-two-chairs.jpg";
import { BriefForm } from "./brief-form";

/** The six services as a bank of lifts, each door part open on its photograph. */
export function ServiceGrid() {
  return (
    <ul className="lift-bank">
      {advisoryServices.map((service, index) => (
        <li key={service.slug}>
          <Link href={`/hotel-advisory/${service.slug}`}>
            <span aria-hidden="true" className="bank-number">
              {index + 1}
            </span>
            <span className="doorway">
              <Image
                alt=""
                placeholder="blur"
                quality={65}
                sizes="(max-width: 800px) 100vw, 33vw"
                src={service.image.src}
                style={{ objectPosition: service.image.position }}
              />
              <span className="door" />
              <span className="door door--right" />
            </span>
            <h2 className="h3">{service.name}</h2>
            <p className="soft">{service.question}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Location leads, since names stay confidential. */
export function MandateList({ items }: { items: Mandate[] }) {
  return (
    <ul className="mandates">
      {items.map((item) => (
        <li key={`${item.title}-${item.place}`}>
          <h3>
            {item.place}
            {item.state ? <span>{item.state}</span> : null}
          </h3>
          <p>{item.title}</p>
          <p>
            {item.role}
            {item.status ? <span>{item.status}</span> : null}
          </p>
        </li>
      ))}
    </ul>
  );
}

/** Top of a service page: the lift has arrived and its doors open. */
export function ServiceArrival({ service }: { service: AdvisoryService }) {
  const floor = advisoryServices.findIndex(({ slug }) => slug === service.slug) + 1;

  return (
    <section className="ride" key={service.slug}>
      <div className="stop">
        <span aria-hidden="true" className="stop-number">
          {floor}
        </span>
        <h1>{service.heading}</h1>
        <p className="lead">{service.lead}</p>
        <a className="button" href="#brief">
          Share a brief
        </a>
      </div>
      <div className="lift lift--arrived">
        <p aria-hidden="true" className="lift-sign">
          <b>{floor}</b>
          {service.name}
        </p>
        <div className="doorway">
          <Image
            alt={service.image.alt}
            className="view view--here"
            priority
            placeholder="blur"
            quality={65}
            sizes="(max-width: 800px) 100vw, 46vw"
            src={service.image.src}
            style={{ objectPosition: service.image.position }}
          />
          <span aria-hidden="true" className="door" />
          <span aria-hidden="true" className="door door--right" />
        </div>
        <nav aria-label="Lift floors" className="lift-panel">
          <Link aria-label="G, Lobby" href="/">
            G
          </Link>
          {advisoryServices.map(({ slug, name }, index) => (
            <Link
              aria-current={slug === service.slug ? "page" : undefined}
              aria-label={`${index + 1}, ${name}`}
              href={`/hotel-advisory/${slug}`}
              key={slug}
            >
              {index + 1}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}

export function RuledList({ items }: { items: string[] }) {
  return (
    <ul className="ruled">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function FaqSection({ items }: { items: FaqItem[] }) {
  return (
    <section className="split faq">
      <h2>Common questions</h2>
      <div>
        {items.map((item, index) => (
          <details key={item.question} open={index === 0}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

const briefIntro = (
  <>
    <h2>Share a brief</h2>
    <p>A few lines are enough. Please leave out guest records and ownership papers for now.</p>
  </>
);

export function BriefSection({
  withImage = false,
  mandateType,
}: {
  withImage?: boolean;
  mandateType?: string;
}) {
  if (withImage) {
    return (
      <section className="brief" id="brief">
        <Image
          alt="Two green armchairs at a small table in a hotel lounge"
          sizes="(max-width: 800px) 100vw, 46vw"
          src={twoChairs}
        />
        <div>
          {briefIntro}
          <BriefForm mandateType={mandateType} />
        </div>
      </section>
    );
  }

  return (
    <section className="brief brief--plain" id="brief">
      <div>{briefIntro}</div>
      <div>
        <BriefForm mandateType={mandateType} />
      </div>
    </section>
  );
}
