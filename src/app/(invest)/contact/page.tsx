import { Suspense } from "react";

import { Enquiry, EnquiryFromAddress } from "@/components/invest/enquiry";
import { investMetadata, investSite } from "@/lib/invest-metadata";
import { investorListings } from "@/lib/listings";

export const metadata = investMetadata({
  title: `Contact Us | ${investSite.brand.name}`,
  description:
    "Speak to Hacoco about a private real estate acquisition, property investment or land requirement across Delhi, NCR, Dubai and selected markets.",
  path: "/contact",
});

const form = {
  fields: investSite.form.fields,
  domain: investSite.primaryDomain,
  leadTag: investSite.form.leadTag,
  thanks: investSite.success.message,
  email: investSite.footer.email,
  properties: Object.fromEntries(investorListings.map(({ slug, name }) => [slug, name])),
};

export default function ContactPage() {
  return (
    <div className="contact">
      <div>
        <h1>Tell us what you want to buy</h1>
        <p>
          The place, the budget and the kind of property are enough to begin. We will reply with a
          question or a property worth looking at.
        </p>
        <dl>
          <div>
            <dt>Prefer to write?</dt>
            <dd>
              <a href={`mailto:${form.email}`}>{form.email}</a>
            </dd>
          </div>
          <div>
            <dt>Looking in South Delhi?</dt>
            <dd>
              We cover Defence Colony, Greater Kailash, Vasant Vihar, Panchsheel Park, Anand
              Niketan, Jor Bagh, Sunder Nagar, Golf Links and the colonies around them.
            </dd>
          </div>
        </dl>
      </div>
      <Suspense fallback={<Enquiry {...form} />}>
        <EnquiryFromAddress {...form} />
      </Suspense>
    </div>
  );
}
