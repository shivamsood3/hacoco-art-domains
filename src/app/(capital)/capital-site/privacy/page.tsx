import { TextPage } from "@/components/capital/sections";
import { capitalMetadata, capitalSite } from "@/lib/capital-metadata";

export const metadata = capitalMetadata({
  title: "Privacy Policy",
  description: "How Hacoco Capital handles the information you share through this website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <TextPage title="Privacy">
      <p>
        This policy explains how Hacoco Capital handles information shared through{" "}
        {capitalSite.primaryDomain}.
      </p>
      <h2>What we collect</h2>
      <p>
        The details you submit through our forms, including your name, email, phone number, company,
        budget range, location preferences and notes about your property requirement.
      </p>
      <h2>How we use it</h2>
      <p>
        To respond to your enquiry, understand your brief, prepare relevant follow-up, keep internal
        records and improve our website and client process. We do not sell your personal information.
      </p>
      <h2>Where it goes</h2>
      <p>
        Form submissions may be sent by email through Resend and may also be logged through a Google
        Sheets webhook as a backup.
      </p>
      <h2>Analytics</h2>
      <p>
        Analytics and advertising tools such as GA4, Meta Pixel and Google Ads may be enabled to
        understand site performance and campaign activity. These tools may use cookies or similar
        identifiers.
      </p>
      <h2>Your details</h2>
      <p>
        To see, correct or delete the details you submitted, email{" "}
        <a href={`mailto:${capitalSite.footer.email}`}>{capitalSite.footer.email}</a>. We will
        respond as reasonably practical based on the nature of the request.
      </p>
    </TextPage>
  );
}
