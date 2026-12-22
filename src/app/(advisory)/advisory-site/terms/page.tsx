import { SiteShell } from "@/components/advisory/site-shell";
import { advisoryContact } from "@/lib/advisory-facts";
import { advisoryMetadata } from "@/lib/advisory-metadata";

export const metadata = advisoryMetadata({
  title: "Terms of Use",
  description: "The terms that apply when you use hacocoadvisory.com.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <SiteShell path="/terms">
      <section className="page-top">
        <h1>Terms of Use</h1>
        <p className="lead">
          By using hacocoadvisory.com, you agree to these terms for Hacoco Advisory.
        </p>
      </section>
      <section className="legal follows">
        <p>
          The content on this website is provided for general information and inquiry purposes only.
          It is not financial, legal, tax, investment, valuation, or professional advice.
        </p>
        <p>
          Submitting a form does not create an advisory, brokerage, agency, or client relationship
          unless a separate written agreement is executed.
        </p>
        <p>
          Any hotel mandate, shortlist, introduction, or discussion is subject to availability,
          independent review, due diligence, documentation, and final agreement between the
          relevant parties.
        </p>
        <p>
          You are responsible for appointing qualified legal, tax, financial, valuation, and
          compliance advisors before making any purchase, sale, investment, or commitment.
        </p>
        <p>
          We may update these terms from time to time. Continued use of this website means you
          accept the current version.
        </p>
        <p>
          For questions, email{" "}
          <a href={`mailto:${advisoryContact.email}`}>{advisoryContact.email}</a>.
        </p>
      </section>
    </SiteShell>
  );
}
