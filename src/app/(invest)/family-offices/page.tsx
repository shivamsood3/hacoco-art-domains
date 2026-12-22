import { Questions, ReadNext, Start } from "@/components/invest/sections";
import { JsonLd } from "@/components/seo-structured-data";
import {
  familyOfficeFaq,
  familyOfficeFit,
  familyOfficeSteps,
  familyOfficeWork,
} from "@/lib/family-office-content";
import { investMetadata, investSite, investUrl } from "@/lib/invest-metadata";

export const metadata = investMetadata({
  title: "Family Office Property Acquisition | Invest With Hacoco",
  description:
    "Mandate-led property and land acquisition support for family offices seeking private opportunities across Delhi, North India, Dubai and selected markets.",
  path: "/family-offices",
});

export default function FamilyOfficesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: "Family Office Property Acquisition Support",
              url: `${investUrl}/family-offices`,
              provider: { "@type": "Organization", name: investSite.brand.name, url: investUrl },
              audience: {
                "@type": "BusinessAudience",
                audienceType: "Family offices, principals, investment teams and appointed advisers",
              },
            },
            {
              "@type": "FAQPage",
              mainEntity: familyOfficeFaq.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: { "@type": "Answer", text: item.answer },
              })),
            },
          ],
        }}
      />
      <div className="head head--dark">
        <div>
          <h1>Buying for a family office</h1>
          <p>
            One brief, a short list, and a record of why each property was kept or turned down.
            Land and property in Delhi, North India, Dubai and a few other places.
          </p>
        </div>
        <ul className="cells">
          {familyOfficeWork.map((item) => (
            <li key={item.title}>
              <h2>{item.title}</h2>
              <p>{item.copy}</p>
            </li>
          ))}
        </ul>
      </div>
      <section className="steps">
        <h2>How we work with you</h2>
        <ol>
          {familyOfficeSteps.map(([title, copy]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="terms tint">
        <h2>Where it helps to have someone here</h2>
        <dl>
          {familyOfficeFit.map(([title, copy]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{copy}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="asked">
        <h2>What family offices ask first</h2>
        <Questions items={familyOfficeFaq} />
      </section>
      <ReadNext
        articles={["india-real-estate-allocation-south-delhi-dubai-goa-land"]}
        pages={["/services/north-india-land-acquisition", "/listings"]}
      />
      <Start
        copy="The place, the kind of property, a rough budget, the timing and who decides. That is a good first note."
        title="What should property do for your family?"
      />
    </>
  );
}
