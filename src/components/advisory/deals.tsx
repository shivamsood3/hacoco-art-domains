import Link from "next/link";

import { dayMonth, digestHref, type Deal, type Digest } from "@/lib/hotel-deals";

/** A hotel key tag with the number of rooms in the deal. */
export function KeyTag({ keys }: { keys: string }) {
  return (
    <p className="key-tag">
      <b>{keys}</b> keys
    </p>
  );
}

export function DealFacts({ deal }: { deal: Deal }) {
  return (
    <p className="deal-facts">
      <span>{deal.kind}</span>
      <span>{deal.place}</span>
      <time dateTime={deal.date}>{dayMonth(deal.date)}</time>
      {deal.price ? <b>{deal.price}</b> : null}
    </p>
  );
}

/** Deals in brief. Each one opens at its place in the digest. */
export function DealBoard({
  digest,
  deals = digest.deals,
  level: Heading = "h3",
}: {
  digest: Digest;
  deals?: Deal[];
  level?: "h2" | "h3";
}) {
  return (
    <ul className="deal-board">
      {deals.map((deal) => (
        <li key={deal.id}>
          <KeyTag keys={deal.keys} />
          <div>
            <Heading className="h3">
              <Link href={`${digestHref(digest)}#${deal.id}`}>{deal.headline}</Link>
            </Heading>
            <DealFacts deal={deal} />
          </div>
        </li>
      ))}
    </ul>
  );
}
