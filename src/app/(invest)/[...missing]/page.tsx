import { notFound } from "next/navigation";

export const metadata = { title: "Page not found | Invest With Hacoco", robots: { index: false } };

// Unknown addresses need a matched route, so the 404 shows inside this layout.
export default function MissingPage() {
  notFound();
}
