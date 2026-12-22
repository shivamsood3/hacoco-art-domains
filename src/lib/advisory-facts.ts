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
  home: "We advise owners, investors and operators on hotel deals. A director handles your mandate from the first call.",
  services: "Five ways we help with a hotel deal, whichever side of it you are on.",
  about:
    "We look at a hotel mandate from three sides: who is across the table, how the deal should be structured, and which risks need a senior decision.",
  contact:
    "Tell us the city, the rough key count, your role and what you need to decide. For an early project, a location and a timeline are enough.",
};

export type AdvisoryServiceSlug =
  | "hotel-acquisitions"
  | "hotel-valuation"
  | "hotel-leasing"
  | "hotel-sales"
  | "hotel-brand-partners";

export const advisoryServiceSummaries: Array<{
  slug: AdvisoryServiceSlug;
  name: string;
  lead: string;
}> = [
  {
    slug: "hotel-acquisitions",
    name: "Hotel acquisitions and M&A",
    lead: "For investors, family offices and hotel companies buying a hotel, a stake or a whole company, and for the owners on the other side.",
  },
  {
    slug: "hotel-valuation",
    name: "Hotel valuations",
    lead: "For buyers, owners and lenders who need a commercial view of value before they commit.",
  },
  {
    slug: "hotel-leasing",
    name: "Hotel leasing",
    lead: "For owners who want to lease out a hotel, and operators who want to take one on.",
  },
  {
    slug: "hotel-sales",
    name: "Hotel sales",
    lead: "For owners, families and shareholders selling a hotel, and buyers looking at one that is for sale.",
  },
  {
    slug: "hotel-brand-partners",
    name: "Brand and management partners",
    lead: "For hotel and land owners who want a brand or an operator, and operators who want more hotels.",
  },
];

export const advisoryFaq = {
  buyersAndSellers: {
    question: "Do you act for buyers and sellers?",
    answer:
      "Yes. We act for buyers and for sellers, and on leases for owners and for operators. Tell us which side you are on when you write.",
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
  confidentiality: {
    question: "How do you keep a deal confidential?",
    answer:
      "We agree with you who hears about it, and in what order. Property details are shared only after an NDA.",
  },
  landowners: {
    question: "I own land, not a hotel. Can you help?",
    answer:
      "Yes. We can look for a hotel brand or developer to build on it with you, for example through a joint venture or a revenue share.",
  },
} satisfies Record<string, FaqItem>;

export const advisoryHomeFaq: FaqItem[] = [
  advisoryFaq.buyersAndSellers,
  advisoryFaq.hotelSize,
  advisoryFaq.equity,
  advisoryFaq.statutoryValuation,
  advisoryFaq.landowners,
  advisoryFaq.confidentiality,
];

// Stored with every lead, so add to these values rather than renaming them.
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
  "M&A",
  "Valuation or feasibility",
  "Leasing",
  "Sale or disposition",
  "Brand or management partner",
  "Other",
];
