import { NextPage, Opening, Pair, Questions, Start, Steps, Terms } from "@/components/capital/sections";
import { JsonLd } from "@/components/seo-structured-data";
import { capitalMetadata } from "@/lib/capital-metadata";
import { dealSteps, familyPapers, familyQuestions, familyRules, pages } from "@/lib/capital-pages";

export const metadata = capitalMetadata({
  title: "Family Office Real Estate Mandates",
  description:
    "Private property deals for family offices in India: how we agree who decides, who sees what, and what your committee receives.",
  path: "/family-offices",
});

export default function FamilyOfficesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: familyQuestions.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <Opening page={pages.family} />
      <Pair
        lead="Before we look for anything, we write down what the property is for, how much time and money it can take, and which risks the family will not accept."
        title="Four things we agree first"
      >
        <Terms items={familyRules} />
      </Pair>
      <Pair
        lead="So your committee can see what is known, what is assumed and what is still open."
        tint="capital"
        title="What you receive"
      >
        <Terms items={familyPapers} />
      </Pair>
      <Pair title="No rush">
        <p className="large">
          If someone presses you to decide quickly, we treat that as a risk. It does not replace
          checking.
        </p>
      </Pair>
      <Steps items={dealSteps} />
      <Pair title="Questions families ask">
        <Questions items={familyQuestions} />
      </Pair>
      <Start />
      <NextPage page={pages.insights} />
    </>
  );
}
