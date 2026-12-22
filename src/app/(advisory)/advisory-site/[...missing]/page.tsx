import { notFound } from "next/navigation";

import { advisoryMetadata } from "@/lib/advisory-metadata";

export const metadata = {
  ...advisoryMetadata({
    title: "Page not found",
    description: "The address may have changed.",
    path: "",
  }),
  alternates: {},
  robots: { index: false },
};

export default function MissingPage() {
  notFound();
}
