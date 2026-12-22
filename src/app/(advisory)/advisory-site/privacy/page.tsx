import { SiteShell } from "@/components/advisory/site-shell";
import { advisoryContact } from "@/lib/advisory-facts";
import { advisoryMetadata } from "@/lib/advisory-metadata";

const description =
  "How Hacoco Advisory handles the information you share through hacocoadvisory.com.";

export const metadata = advisoryMetadata({
  title: "Privacy Policy",
  description,
  path: "/privacy",
});

// Name a service only when it is switched on for this deployment.
const keepsSheetCopy = Boolean(process.env.GOOGLE_SHEETS_WEBHOOK_URL);
const trackingTools = [
  process.env.NEXT_PUBLIC_GA4_ID && "Google Analytics",
  process.env.NEXT_PUBLIC_GA4_ID && process.env.NEXT_PUBLIC_GOOGLE_ADS_ID && "Google Ads",
  process.env.NEXT_PUBLIC_META_PIXEL_ID && "Meta Pixel",
].filter((tool): tool is string => Boolean(tool));

export default function PrivacyPage() {
  return (
    <SiteShell path="/privacy">
      <section className="page-top">
        <h1>Privacy Policy</h1>
        <p className="lead">
          This policy explains how Hacoco Advisory handles information shared through
          hacocoadvisory.com.
        </p>
      </section>
      <section className="legal follows">
        <p>
          We collect the details you submit through our form: your name, email address, role, the
          help you need and what you are trying to do. If you choose to add them, we also collect
          your phone number, city or location, company, and asset or project.
        </p>
        <p>
          We use this information to respond to your inquiry, qualify your brief, prepare relevant
          follow up, maintain internal lead records, and improve our website and client process.
        </p>
        <p>
          Form submissions are sent to us by email through Resend
          {keepsSheetCopy ? ", and a copy is kept in Google Sheets as an operational backup" : ""}.
          We do not sell your personal information.
        </p>
        {trackingTools.length > 0 ? (
          <p>
            We use {new Intl.ListFormat("en-IN").format(trackingTools)} to understand site
            performance and campaign activity. These tools may use cookies or similar identifiers.
          </p>
        ) : null}
        <p>
          To request access, correction, or deletion of your submitted details, email{" "}
          <a href={`mailto:${advisoryContact.email}`}>{advisoryContact.email}</a>. We will respond
          as reasonably practical based on the nature of the request.
        </p>
      </section>
    </SiteShell>
  );
}
