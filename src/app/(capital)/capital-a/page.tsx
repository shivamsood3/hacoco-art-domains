import Image from "next/image";
import Link from "next/link";

import { Meet } from "@/components/capital-meet";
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

import logo from "../../../../public/images/advisory/hacoco-mark.png";
import portrait from "../../../../public/images/advisory/team/shivam-sood.jpg";
import table from "../../../../public/images/capital/library-table.jpg";
import mansion from "../../../../public/images/capital/mansion-front.jpg";
import "./a.css";

function Wordmark() {
  return (
    <Link className="wordmark" href="/capital-a">
      <Image alt="" height={36} src={logo} />
      <span>
        <b>Hacoco</b> Capital
      </span>
    </Link>
  );
}

export default function CapitalPreviewA() {
  return (
    <div className="design-a">
      <header className="top">
        <Wordmark />
        <nav aria-label="Main">
          {capitalMenu.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <a className="button" href="#start">
          Start a conversation
        </a>
        <details className="small-menu">
          <summary>Menu</summary>
          <nav aria-label="Main, small screens">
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
        <Meet>
          <div className="half half--capital">
            <Image alt="Grand town house with its front door at the centre" className="whole" placeholder="blur" priority quality={75} sizes="100vw" src={mansion} />
          </div>
          <div className="half half--property">
            <Image alt="" className="whole" placeholder="blur" priority quality={75} sizes="100vw" src={mansion} />
          </div>
          <h1 className="meet-words">
            <span>Capital looking for property.</span> <span>Property looking for capital.</span>
          </h1>
          <p className="meet-line">We bring the two sides together.</p>
        </Meet>

        <section className="sides" aria-labelledby="sides-title">
          <h2 className="visually-hidden" id="sides-title">
            What we do for each side
          </h2>
          <div aria-hidden="true" className="sides-heads">
            <p>If you have capital</p>
            <p>If you have a property</p>
          </div>
          <ul>
            {dealTypes.map((deal) => (
              <li key={deal.name}>
                <h3>
                  <Link href={deal.href}>{deal.name}</Link>
                </h3>
                <p className="for-capital">
                  <b>If you have capital</b>
                  {deal.capital}
                </p>
                <p className="for-property">
                  <b>If you have a property</b>
                  {deal.property}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="family">
          <Image alt="Long table and chairs in a private library" placeholder="blur" sizes="(max-width: 800px) 100vw, 55vw" src={table} />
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
        </section>

        <section className="steps">
          <h2>How a deal runs</h2>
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
            <h2>You speak to {capitalPerson.name}</h2>
            <p>{capitalPerson.copy}</p>
            <p>
              <Link href="/about">About Hacoco Capital</Link>
              <a href={capitalPerson.linkedIn} rel="noopener noreferrer" target="_blank">
                LinkedIn
              </a>
            </p>
          </div>
        </section>

        <section className="questions">
          <h2>Common questions</h2>
          <div>
            {capitalQuestions.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
            <p className="hotel-note">
              Buying, selling or leasing a hotel?{" "}
              <a href="https://hacocoadvisory.com">Go to Hacoco Advisory</a>
            </p>
          </div>
        </section>

        <section className="start" id="start">
          <h2 className="visually-hidden">Start a conversation</h2>
          <Link href={capitalContact.invest}>
            <span>I have capital</span>
            <small>Tell us what you want to own</small>
          </Link>
          <Link href={capitalContact.property}>
            <span>I have a property</span>
            <small>Tell us what you want to do with it</small>
          </Link>
        </section>
      </main>

      <footer className="bottom">
        <Wordmark />
        <a href={`mailto:${capitalContact.email}`}>{capitalContact.email}</a>
        <nav aria-label="Footer">
          <Link href="/disclaimer">Disclaimer</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
        <p>{capitalNotice}</p>
      </footer>
    </div>
  );
}
