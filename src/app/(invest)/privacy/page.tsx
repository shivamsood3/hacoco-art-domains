import { investMetadata, investSite } from "@/lib/invest-metadata";

export const metadata = investMetadata({
  title: `Privacy Policy | ${investSite.brand.name}`,
  description: `Privacy policy for ${investSite.brand.name}.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  const email = investSite.footer.email;

  return (
    <article className="legal">
      <h1>Privacy Policy</h1>
      <div className="prose">
        <p>
          This policy explains how {investSite.brand.name} handles information shared through{" "}
          {investSite.primaryDomain}.
        </p>
        <p>
          We collect the details you submit through our forms, including name, email, phone number,
          budget range, location preferences, and property notes related to your real estate
          requirement.
        </p>
        <p>
          We use this information to respond to your inquiry, qualify your brief, prepare relevant
          follow up, maintain internal lead records, and improve our website and client process.
        </p>
        <p>
          Form submissions may be sent by email through Resend and may also be logged through a
          Google Sheets webhook for operational backup. We do not sell your personal information.
        </p>
        <p>
          Analytics and advertising tools such as GA4, Meta Pixel, and Google Ads may be enabled to
          understand site performance and campaign activity. These tools may use cookies or similar
          identifiers.
        </p>
        <p>
          To request access, correction, or deletion of your submitted details, email{" "}
          <a href={`mailto:${email}`}>{email}</a>. We will respond as reasonably practical based on
          the nature of the request.
        </p>
      </div>
    </article>
  );
}
