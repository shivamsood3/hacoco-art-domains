import Image from "next/image";
import Link from "next/link";

import {
  capitalContact,
  capitalMenu,
  capitalNotice,
  capitalPerson,
  capitalQuestions,
  dealSteps,
  dealTypes,
  familyOffices,
} from "@/lib/capital-preview-content";

import portrait from "../../../../public/images/advisory/team/shivam-sood.jpg";
import table from "../../../../public/images/capital/library-table.jpg";
import signing from "../../../../public/images/capital/signing.jpg";
import towers from "../../../../public/images/capital/two-towers.jpg";
import "./b.css";

export default function CapitalPreviewB() {
  return (
    <div className="design-b">
      <header className="top">
        <Link className="wordmark" href="/capital-b">
          Hacoco Capital
        </Link>
        <details className="menu">
          <summary>Menu</summary>
          <nav aria-label="Main">
            {capitalMenu.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
            <Link href="/private-desk">Contact</Link>
          </nav>
        </details>
      </header>

      <main id="content">
        <section className="opening">
          <Image alt="Two striped towers facing each other across open sky" placeholder="blur" priority quality={75} sizes="100vw" src={towers} />
          <h1>
            Capital and property, <br />
            properly <em>introduced.</em>
          </h1>
        </section>

        <section className="intro">
          <Image alt="Hand with a pen above a contract" placeholder="blur" sizes="(max-width: 800px) 100vw, 46vw" src={signing} />
          <div>
            <h2>
              It takes more than <br />a <em>signature.</em>
            </h2>
            <p>
              We work with people who want to buy property and people who own it. We check both sides
              before we introduce them.
            </p>
            <a className="onward" href="#steps">
              How a deal runs
            </a>
          </div>
        </section>

        <section className="work">
          <h2 className="ruled">What we work on</h2>
          <ul aria-label="Kinds of deal" className="reel" tabIndex={0}>
            {dealTypes.map((deal) => (
              <li key={deal.name}>
                <Image alt={deal.alt} placeholder="blur" sizes="(max-width: 800px) 82vw, 52vw" src={deal.image} />
                <h3>
                  <Link href={deal.href}>{deal.name}</Link>
                </h3>
                <p>
                  <b>With capital</b> {deal.capital}
                </p>
                <p>
                  <b>With a property</b> {deal.property}
                </p>
              </li>
            ))}
            <li className="reel-end">
              <Link href="/strategies">See all strategies</Link>
            </li>
          </ul>
        </section>

        <section className="note">
          <h2 className="ruled">From our notes</h2>
          <blockquote>
            <p>A mandate is not a wishlist. It is a decision framework.</p>
            <footer>
              <Link href="/insights/private-real-estate-capital-needs-a-mandate-before-a-market">
                Why private capital needs a mandate before a market
              </Link>
            </footer>
          </blockquote>
        </section>

        <section className="family">
          <div>
            <h2>{familyOffices.title}</h2>
            <p>{familyOffices.copy}</p>
            <dl>
              {familyOffices.rules.map((rule) => (
                <div key={rule.title}>
                  <dt>{rule.title}</dt>
                  <dd>{rule.copy}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Image alt="Long table and chairs in a private library" placeholder="blur" sizes="(max-width: 800px) 100vw, 46vw" src={table} />
        </section>

        <section className="steps" id="steps">
          <h2 className="ruled">How a deal runs</h2>
          <ol>
            {dealSteps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="person">
          <Image alt={capitalPerson.name} sizes="(max-width: 800px) 220px, 320px" src={portrait} />
          <div>
            <h2>
              You speak to <em>{capitalPerson.name}</em>
            </h2>
            <p>{capitalPerson.copy}</p>
            <Link className="onward" href="/about">
              About Hacoco Capital
            </Link>
          </div>
        </section>

        <section className="questions">
          <h2 className="ruled">Common questions</h2>
          <div>
            {capitalQuestions.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="bottom">
        <p className="invite">
          <Link href={capitalContact.invest}>I have capital</Link>
          <Link href={capitalContact.property}>I have a property</Link>
        </p>
        <p className="big-name">Hacoco Capital</p>
        <div>
          <a href={`mailto:${capitalContact.email}`}>{capitalContact.email}</a>
          <a href="https://hacocoadvisory.com">Hotels: Hacoco Advisory</a>
          <Link href="/disclaimer">Disclaimer</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
        <p className="fine">{capitalNotice}</p>
      </footer>
    </div>
  );
}
