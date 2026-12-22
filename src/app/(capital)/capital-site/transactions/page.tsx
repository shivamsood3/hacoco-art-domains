import { NextPage, Opening, Pair, Start, Steps, Terms } from "@/components/capital/sections";
import { capitalMetadata } from "@/lib/capital-metadata";
import { dealSteps, ownerOptions, ownerPreparation, pages } from "@/lib/capital-pages";

export const metadata = capitalMetadata({
  title: "Private Property Sales and Partners for Owners",
  description:
    "Sell a large property, sell part of it, or find a capital partner or builder privately in India with Hacoco Capital.",
  path: "/transactions",
});

export default function PropertySidePage() {
  return (
    <>
      <Opening page={pages.property} />
      <Pair title="What you can do with it">
        <Terms items={ownerOptions} />
      </Pair>
      <Pair
        lead="A buyer who sees weak information early uses it against you. So we settle four things first."
        tint="property"
        title="Before anyone hears about it"
      >
        <Terms items={ownerPreparation} />
      </Pair>
      <Steps items={dealSteps} />
      <Pair title="Who hears about it">
        <p className="large">
          A few buyers who can pay and can explain why they want it. Large deals do not close just
          because more people have seen them.
        </p>
      </Pair>
      <Start />
      <NextPage page={pages.deals} />
    </>
  );
}
