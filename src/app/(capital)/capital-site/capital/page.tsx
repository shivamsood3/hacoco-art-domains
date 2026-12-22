import { NextPage, Opening, Pair, Start, Steps, Terms } from "@/components/capital/sections";
import { capitalMetadata } from "@/lib/capital-metadata";
import { capitalChecks, capitalFirstQuestions, dealSteps, pages } from "@/lib/capital-pages";

export const metadata = capitalMetadata({
  title: "Private Real Estate Capital Mandates",
  description:
    "Tell Hacoco Capital what you want to own. We look for income property, homes, land and redevelopment privately in India and check each one before you see it.",
  path: "/capital",
});

export default function CapitalSidePage() {
  return (
    <>
      <Opening page={pages.capital} />
      <Pair
        lead="A clear brief rules out most properties quickly. That is the point of it."
        title="What we ask you first"
      >
        <Terms items={capitalFirstQuestions} />
      </Pair>
      <Pair
        lead="Your own lawyers, tax advisers and valuers still do their work. We help you ask them the right questions."
        tint="property"
        title="What we check before you see it"
      >
        <Terms items={capitalChecks} />
      </Pair>
      <Steps items={dealSteps} />
      <Pair title="What you will not find here">
        <p className="large">
          A list of properties, or a list of buyers. Both are private, and we share them one
          conversation at a time.
        </p>
      </Pair>
      <Start />
      <NextPage page={pages.property} />
    </>
  );
}
