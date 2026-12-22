import Image from "next/image";
import Link from "next/link";

import type { PageOpening } from "@/lib/capital-pages";

/** The two halves every page opens with. They slide into line on arrival. */
export function Opening({ page, long = false }: { page: PageOpening; long?: boolean }) {
  return (
    <section className={`open open--${page.side}${long ? " open--long" : ""}`}>
      <div className="open-words">
        <h1>{page.title}</h1>
        <p>{page.intro}</p>
      </div>
      <div className="open-photo">
        <Image alt={page.alt} fill placeholder="blur" priority sizes="(max-width: 800px) 100vw, 50vw" src={page.image} />
      </div>
    </section>
  );
}

/** Closes a page with the start of the next one, so the site reads as one page. */
export function NextPage({ page, long = false }: { page: PageOpening; long?: boolean }) {
  return (
    <Link className={`open open--${page.side} open--next${long ? " open--long" : ""}`} href={page.href}>
      <div className="open-words">
        <small>Next</small>
        <h2>{page.title}</h2>
      </div>
      <div className="open-photo">
        <Image alt="" fill placeholder="blur" sizes="(max-width: 800px) 100vw, 50vw" src={page.image} />
      </div>
    </Link>
  );
}

export function Start() {
  return (
    <section className="start" id="start">
      <h2 className="visually-hidden">Start a conversation</h2>
      <Link href="/private-desk?route=capital">
        <span>I have capital</span>
        <small>Tell us what you want to own</small>
      </Link>
      <Link href="/private-desk?route=transaction">
        <span>I have a property</span>
        <small>Tell us what you want to do with it</small>
      </Link>
    </section>
  );
}

/** Heading on one side of the centre line, content on the other. */
export function Pair({
  title,
  lead,
  tint,
  children,
}: {
  title: string;
  lead?: string;
  tint?: "capital" | "property";
  children: React.ReactNode;
}) {
  return (
    <section className={tint ? `pair pair--${tint}` : "pair"}>
      <div>
        <h2>{title}</h2>
        {lead ? <p className="lead">{lead}</p> : null}
      </div>
      <div>{children}</div>
    </section>
  );
}

export function Terms({ items }: { items: { title: string; copy: string }[] }) {
  return (
    <dl>
      {items.map((item) => (
        <div key={item.title}>
          <dt>{item.title}</dt>
          <dd>{item.copy}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Questions({ items }: { items: { question: string; answer: string }[] }) {
  return items.map((item) => (
    <details key={item.question}>
      <summary>{item.question}</summary>
      <p>{item.answer}</p>
    </details>
  ));
}

export function Steps({ items }: { items: { title: string; copy: string }[] }) {
  return (
    <section className="steps">
      <h2>How a deal runs</h2>
      <ol>
        {items.map((step) => (
          <li key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Plain pages: a coloured half for the title, the text on the other side. */
export function TextPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="text-page">
      <h1>{title}</h1>
      <div>{children}</div>
    </article>
  );
}
