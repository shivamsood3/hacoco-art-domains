import type { Metadata } from "next";

import { CommoditySiteRenderer } from "@/components/commodity-site-renderer";
import { commodityArchiveConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Archived Commodity Trade Desk | Hacoco Advisory",
  description:
    "Archived Hacoco Advisory commodity sourcing and trade facilitation content.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ArchivedCommoditiesPage() {
  return <CommoditySiteRenderer site={commodityArchiveConfig} />;
}
