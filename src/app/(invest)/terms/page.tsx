import { investMetadata, investSite } from "@/lib/invest-metadata";

export const metadata = investMetadata({
  title: `Terms of Use | ${investSite.brand.name}`,
  description: `Terms of use for ${investSite.brand.name}.`,
  path: "/terms",
});

export default function TermsPage() {
  const email = investSite.footer.email;

  return (
    <article className="legal">
      <h1>Terms of Use</h1>
      <div className="prose">
        <p>
          By using {investSite.primaryDomain}, you agree to these terms for {investSite.brand.name}.
        </p>
        <p>
          The content on this website is provided for general information and inquiry purposes only.
          It is not financial, legal, tax, investment, valuation, or professional advice.
        </p>
        <p>
          Submitting a form does not create an advisory, brokerage, agency, or client relationship
          unless a separate written agreement is executed.
        </p>
        <p>
          Any real estate opportunity, shortlist, introduction, or discussion is subject to
          availability, independent review, due diligence, documentation, and final agreement
          between the relevant parties.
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
          For questions, email <a href={`mailto:${email}`}>{email}</a>.
        </p>
      </div>
    </article>
  );
}
