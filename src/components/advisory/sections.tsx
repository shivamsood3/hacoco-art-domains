import Image from "next/image";
import Link from "next/link";

import { advisoryServices } from "@/lib/advisory-content";
import type { Mandate } from "@/lib/advisory-mandates";
import type { FaqItem } from "@/lib/site-config";

import verandah from "../../../public/images/advisory/contact-verandah.jpg";
import { BriefForm } from "./brief-form";

export function ServiceGrid() {
  return (
    <div className="service-grid">
      {advisoryServices.map((service, index) => {
        const isWide = index % 4 === 0 || index % 4 === 3;

        return (
          <Link href={`/hotel-advisory/${service.slug}`} key={service.slug}>
            <Image
              alt=""
              sizes={`(max-width: 800px) 100vw, ${isWide ? 56 : 42}vw`}
              src={service.image.src}
              style={{ objectPosition: service.image.position }}
            />
            <h2 className="h3">{service.name}</h2>
            <p className="soft">{service.question}</p>
          </Link>
        );
      })}
    </div>
  );
}

/** Shown as key tags on a hotel key rail. */
export function MandateList({ items }: { items: Mandate[] }) {
  return (
    <ul className="keys">
      {items.map((item) => (
        <li key={`${item.title}-${item.place}`}>
          <h3>{item.title}</h3>
          {item.status ? <small>{item.status}</small> : null}
          <p>{item.place}</p>
          <p>{item.role}</p>
        </li>
      ))}
    </ul>
  );
}

/** The lift panel at the top of a service page, with one button per service. */
export function FloorPanel({ current }: { current: string }) {
  return (
    <nav aria-label="Lift floors" className="floor-panel">
      <Link aria-label="G, Lobby" href="/">
        G
      </Link>
      {advisoryServices.map(({ slug, name }, index) => (
        <Link
          aria-current={slug === current ? "page" : undefined}
          aria-label={`${index + 1}, ${name}`}
          href={`/hotel-advisory/${slug}`}
          key={slug}
        >
          {index + 1}
        </Link>
      ))}
    </nav>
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
          alt="Two cane chairs on a hotel balcony overlooking hills"
          sizes="(max-width: 800px) 115vw, 88vw"
          src={verandah}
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
