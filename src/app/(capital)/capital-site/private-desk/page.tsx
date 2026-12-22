import { Suspense } from "react";

import { Desk, DeskFromAddress } from "@/components/capital/desk";
import { capitalMetadata } from "@/lib/capital-metadata";

export const metadata = capitalMetadata({
  title: "Contact the Private Desk",
  description:
    "Tell Hacoco Capital what you want to own, or what you want to do with your property. Every enquiry is private.",
  path: "/private-desk",
});

export default function PrivateDeskPage() {
  return (
    <>
      <div className="desk-title">
        <h1>Start a conversation</h1>
        <p>Tell us which side you are on. We will take it from there.</p>
      </div>
      <Suspense fallback={<Desk kind="deploy" />}>
        <DeskFromAddress />
      </Suspense>
    </>
  );
}
