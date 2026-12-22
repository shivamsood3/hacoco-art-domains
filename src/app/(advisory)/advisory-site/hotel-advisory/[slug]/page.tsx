import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  BriefSection,
  FaqSection,
  FloorPanel,
  MandateList,
  RuledList,
} from "@/components/advisory/sections";
import { SiteShell } from "@/components/advisory/site-shell";
import { advisoryServices } from "@/lib/advisory-content";
import { mandates } from "@/lib/advisory-mandates";
import { advisoryMetadata } from "@/lib/advisory-metadata";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = true;

export function generateStaticParams() {
  return advisoryServices.map(({ slug }) => ({ slug }));
}

async function findService(params: PageProps["params"]) {
  const { slug } = await params;
  return advisoryServices.find((service) => service.slug === slug);
}

export async function generateMetadata({ params }: PageProps) {
  const service = await findService(params);
  if (!service) return { title: "Page not found | Hacoco Advisory" };

  return advisoryMetadata({
    title: service.seoTitle,
    description: service.lead,
    path: `/hotel-advisory/${service.slug}`,
  });
}

export default async function ServicePage({ params }: PageProps) {
  const service = await findService(params);
  if (!service) notFound();

  const relatedMandates = mandates.filter((item) => item.relatedService === service.slug);
  const otherServices = advisoryServices.filter(({ slug }) => slug !== service.slug);

  return (
    <SiteShell hasForm path={`/hotel-advisory/${service.slug}`}>
      <section className="hero">
        <h1>{service.heading}</h1>
        <p className="lead">{service.lead}</p>
      </section>
      <FloorPanel current={service.slug} />
      <div className="arrival" key={service.slug}>
        <Image
          alt={service.image.alt}
          className="wide-image"
          priority
          quality={65}
          sizes="(max-width: 800px) 165vw, 100vw"
          src={service.image.src}
          style={{ objectPosition: service.image.position }}
        />
        <span aria-hidden="true" className="door" />
        <span aria-hidden="true" className="door door--right" />
      </div>

      <section className="pair question">
        <h2>{service.question}</h2>
        <p className="lead">{service.answer}</p>
      </section>

      <section className="pair follows">
        <div>
          <h2>What we do</h2>
          <RuledList items={service.whatWeDo} />
        </div>
        <div>
          <h2>What we check</h2>
          <RuledList items={service.whatWeCheck} />
        </div>
      </section>

      <section className="pair mist">
        <div>
          <h2>What you get</h2>
          <RuledList items={service.whatYouGet} />
        </div>
        <div>
          <h2>For the first call</h2>
          <p>{service.firstCall}</p>
          <p>
            Estimates are fine. Please leave guest records and ownership papers out of your first
            message.
          </p>
        </div>
      </section>

      <FaqSection items={service.faq} />

      {relatedMandates.length > 0 ? (
        <section className="split follows">
          <h2>Related mandates</h2>
          <MandateList items={relatedMandates} />
        </section>
      ) : null}

      <section className="split follows">
        <h2>Other services</h2>
        <ul className="ruled other-services">
          {otherServices.map((other) => (
            <li key={other.slug}>
              <Link href={`/hotel-advisory/${other.slug}`}>
                <h3>{other.name}</h3>
                <p className="soft">{other.question}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <BriefSection mandateType={service.mandateType} />
    </SiteShell>
  );
}
