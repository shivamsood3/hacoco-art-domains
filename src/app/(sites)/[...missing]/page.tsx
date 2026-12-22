import { notFound } from "next/navigation";

// Unknown URLs need a matched route so the 404 renders inside this root layout.
export default function MissingPage() {
  notFound();
}
