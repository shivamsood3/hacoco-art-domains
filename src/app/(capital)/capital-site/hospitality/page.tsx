import { NextPage, Opening, Pair, Start } from "@/components/capital/sections";
import { advisoryServiceSummaries } from "@/lib/advisory-facts";
import { capitalMetadata } from "@/lib/capital-metadata";
import { pages } from "@/lib/capital-pages";

export const metadata = capitalMetadata({
  title: "Hotels",
  description:
    "Hacoco's hotel work, including acquisitions, sales, leasing and valuation, is handled by Hacoco Advisory.",
  path: "/hospitality",
});

export default function HotelsPage() {
  return (
    <>
      <Opening page={pages.hotels} />
      <Pair title="What Hacoco Advisory does">
        <dl>
          {advisoryServiceSummaries.map((service) => (
            <div key={service.slug}>
              <dt>
                <a href={`https://hacocoadvisory.com/hotel-advisory/${service.slug}`}>
                  {service.name}
                </a>
              </dt>
              <dd>{service.lead}</dd>
            </div>
          ))}
        </dl>
      </Pair>
      <Start />
      <NextPage page={pages.deals} />
    </>
  );
}
