import { notFound } from "next/navigation";

import { capitalMetadata } from "@/lib/capital-metadata";

export const metadata = {
  ...capitalMetadata({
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
