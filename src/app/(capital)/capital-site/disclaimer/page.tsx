import { TextPage } from "@/components/capital/sections";
import { capitalMetadata } from "@/lib/capital-metadata";

export const metadata = capitalMetadata({
  title: "Disclaimer",
  description: "What Hacoco Capital does and does not do.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <TextPage title="Disclaimer">
      <h2>No regulated investment advice</h2>
      <p>
        Hacoco Capital provides real estate transaction advisory, origination, sourcing, preparation,
        opportunity assessment and counterparty introduction support. It does not operate as a fund
        manager, lender, portfolio manager or regulated investment adviser.
      </p>
      <h2>No guarantees</h2>
      <p>
        Hacoco Capital does not guarantee capital, introductions, transaction closure, returns,
        yield, appreciation, liquidity, permissions, approvals or financing outcomes.
      </p>
      <h2>Independent professional review</h2>
      <p>
        Real estate transactions may require independent legal, tax, technical, valuation, financial,
        regulatory and other professional advice. Hacoco Capital may help coordinate a process, but
        it does not replace independent specialist review.
      </p>
      <h2>Confidential information</h2>
      <p>
        Public website forms should not be used to submit sensitive documents. Transaction
        materials, if any, are shared only after fit, permission and confidentiality expectations
        are clear.
      </p>
    </TextPage>
  );
}
