import Link from "next/link";

import { DealBoard } from "@/components/advisory/deals";
import { BriefSection } from "@/components/advisory/sections";
import { SiteShell } from "@/components/advisory/site-shell";
import { advisoryMetadata } from "@/lib/advisory-metadata";
import { dayMonth, dealsPath, digestHref, digests } from "@/lib/hotel-deals";

const lead =
  "Which hotels were sold, who took over the running of them, and which brands signed where. With our view on what it means if you own a hotel or want to buy one.";

export const metadata = advisoryMetadata({
  title: "Hotel Deals in India",
  description:
    "Hotel sales, management changes and brand signings in India, with sources and a short view on what each deal means for owners and buyers.",
  path: dealsPath,
});

export default function HotelDealsPage() {
  return (
    <SiteShell hasForm path={dealsPath}>
      <section className="page-top">
        <h1>Hotel deals in India</h1>
        <p className="lead">{lead}</p>
      </section>
      {digests.map((digest, index) => (
        <section className="follows" key={digest.slug}>
          <div className="digest-heading">
            <h2>{digest.title.replace("Hotel deals in India: ", "")}</h2>
            <p>
              <Link className={index === 0 ? "button" : "tap"} href={digestHref(digest)}>
                Read the {digest.title.replace("Hotel deals in India: ", "")} digest
              </Link>
              <span className="soft">
                Published <time dateTime={digest.date}>{dayMonth(digest.date, true)}</time>
              </span>
            </p>
          </div>
          <DealBoard digest={digest} />
        </section>
      ))}
      <BriefSection />
    </SiteShell>
  );
}
