import { TextPage } from "@/components/capital/sections";
import { capitalMetadata, capitalSite } from "@/lib/capital-metadata";

export const metadata = capitalMetadata({
  title: "Terms of Use",
  description: "Terms of use for the Hacoco Capital website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <TextPage title="Terms of use">
      <p>By using {capitalSite.primaryDomain}, you agree to these terms.</p>
      <h2>General information only</h2>
      <p>
        The content on this website is provided for general information and enquiry purposes only. It
        is not financial, legal, tax, investment, valuation or professional advice.
      </p>
      <h2>No client relationship</h2>
      <p>
        Submitting a form does not create an advisory, brokerage, agency or client relationship
        unless a separate written agreement is executed.
      </p>
      <h2>Opportunities and introductions</h2>
      <p>
        Any real estate opportunity, shortlist, introduction or discussion is subject to
        availability, independent review, due diligence, documentation and final agreement between
        the relevant parties.
      </p>
      <h2>Your own advisers</h2>
      <p>
        You are responsible for appointing qualified legal, tax, financial, valuation and compliance
        advisers before making any purchase, sale, investment or commitment.
      </p>
      <h2>Changes</h2>
      <p>
        We may update these terms from time to time. Continued use of this website means you accept
        the current version. For questions, email{" "}
        <a href={`mailto:${capitalSite.footer.email}`}>{capitalSite.footer.email}</a>.
      </p>
    </TextPage>
  );
}
