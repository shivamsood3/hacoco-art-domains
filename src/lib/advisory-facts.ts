// Plain facts about Hacoco Advisory with no image imports, so the sitemap,
// llms.txt, structured data and form config can share them with the pages.
import type { FaqItem } from "./site-config";

export const advisoryContact = {
  legalName: "Hacoco Ventures Private Limited",
  phoneDisplay: "+91 98181 99776",
  phone: "+919818199776",
  whatsApp: "https://wa.me/919818199776",
  email: "shiv@hacocoadvisory.com",
  secondEmail: "abhi@hacocoadvisory.com",
};

export const advisoryLeads = {
  home: "We advise owners, investors and developers on hotel deals. A director handles your mandate from the first call.",
  services: "Six kinds of hotel mandate, from a first look at a site to closing a sale.",
  about:
    "We look at a hotel mandate from three sides: who is across the table, how the deal should be structured, and which risks need a senior decision.",
  contact:
    "Tell us the city, the rough key count, your role and what you need to decide. For an early project, a location and a timeline are enough.",
};

export type AdvisoryServiceSlug =
  | "hotel-acquisitions"
  | "hotel-sales"
  | "hotel-valuation"
  | "hotel-development"
  | "hotel-ma"
  | "on-ground";

export const advisoryServiceSummaries: Array<{
  slug: AdvisoryServiceSlug;
  name: string;
  lead: string;
}> = [
  {
    slug: "hotel-acquisitions",
    name: "Hotel acquisitions",
    lead: "For investors, family offices and operators who want to buy a hotel, or part of one.",
  },
  {
    slug: "hotel-sales",
    name: "Hotel sales",
    lead: "For owners, families, shareholders and lenders considering a full sale, a stake sale or another exit.",
  },
  {
    slug: "hotel-valuation",
    name: "Valuation and feasibility",
    lead: "For owners, buyers, developers and lenders who need a commercial view before they commit.",
  },
  {
    slug: "hotel-development",
    name: "Hotel development",
    lead: "For landowners, developers and hotel companies looking at a new build, a conversion or a stalled project.",
  },
  {
    slug: "hotel-ma",
    name: "Hotel M&A",
    lead: "For hotel companies, promoters and investors dealing in shares, platforms or portfolios.",
  },
  {
    slug: "on-ground",
    name: "On-ground support",
    lead: "For investors, owners and deal teams who need a senior person on site in selected Indian markets.",
  },
];

export const advisoryFaq = {
  buyersAndSellers: {
    question: "Do you act for buyers and sellers?",
    answer:
      "Yes. We take acquisition mandates from buyers and sale mandates from owners and their authorised advisers.",
  },
  hotelSize: {
    question: "What size of hotel do you work on?",
    answer:
      "There is no fixed key count. We look at boutique, limited-service, full-service and resort hotels where the deal and the people behind it are credible.",
  },
  equity: {
    question: "Do you raise equity?",
    answer:
      "On some mandates, yes. If a deal needs an equity partner, we agree that part of the work with you at the start.",
  },
  statutoryValuation: {
    question: "Can you give a statutory valuation?",
    answer:
      "No. We give a commercial view of value to help you decide and negotiate. If a lender, court or regulator needs a formal valuation, a qualified independent valuer must provide it.",
  },
  onGroundScope: {
    question: "What does on-ground support include?",
    answer:
      "Site visits, follow-up with owners and consultants, document tracking and a record of open issues. We agree the exact scope for each mandate.",
  },
  newAndExisting: {
    question: "Do you work on new and existing buildings?",
    answer:
      "Yes. We look at new builds, conversions, incomplete projects and repositioning, if there is enough reliable information to work from.",
  },
} satisfies Record<string, FaqItem>;

export const advisoryHomeFaq: FaqItem[] = [
  advisoryFaq.buyersAndSellers,
  advisoryFaq.hotelSize,
  advisoryFaq.equity,
  advisoryFaq.statutoryValuation,
  advisoryFaq.onGroundScope,
];

// Stored with every lead, so keep these values unchanged.
export const briefRoles = [
  "Owner",
  "Investor or family office",
  "Developer",
  "Operator or hotel company",
  "Advisor or mandate holder",
  "Other",
];

export const briefMandateTypes = [
  "Acquisition",
  "Sale or disposition",
  "Greenfield development",
  "Brownfield acquisition or repositioning",
  "M&A",
  "Valuation or feasibility",
  "On-ground advisory",
  "Other",
];
