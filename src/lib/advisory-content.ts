import type { StaticImageData } from "next/image";

import acquisitionsImage from "../../public/images/advisory/acquisitions-lit-rooms.jpg";
import developmentImage from "../../public/images/advisory/development-unfinished-hillside.jpg";
import maImage from "../../public/images/advisory/ma-hotel-sign.jpg";
import onGroundImage from "../../public/images/advisory/on-ground-site-walk.jpg";
import salesImage from "../../public/images/advisory/sales-hotel-papers.jpg";
import abhiroopImage from "../../public/images/advisory/team/abhiroop-bhattacharjee.jpg";
import narinderImage from "../../public/images/advisory/team/narinder-k-sood.jpg";
import shivamImage from "../../public/images/advisory/team/shivam-sood.jpg";
import valuationImage from "../../public/images/advisory/valuation-two-hotels.jpg";

import { advisoryFaq, type AdvisoryServiceSlug, advisoryServiceSummaries } from "./advisory-facts";
import type { FaqItem } from "./site-config";

export const photographNote =
  "Photographs on this site are illustrative and do not show client properties.";

export type AdvisoryService = {
  slug: AdvisoryServiceSlug;
  name: string;
  lead: string;
  seoTitle: string;
  heading: string;
  question: string;
  answer: string;
  image: { src: StaticImageData; alt: string; position: string };
  whatWeDo: string[];
  whatWeCheck: string[];
  whatYouGet: string[];
  firstCall: string;
  faq: FaqItem[];
  mandateType: string;
};

type ServiceDetail = Omit<AdvisoryService, "slug" | "name" | "lead">;

const details: Record<AdvisoryServiceSlug, ServiceDetail> = {
  "hotel-acquisitions": {
    seoTitle: "Hotel Acquisition Advisory",
    heading: "Buy a hotel in India",
    question: "How many rooms can you still sell during the refurbishment?",
    answer:
      "Most purchases come with works. Every room closed for refurbishment earns nothing while wages and interest carry on. A sound offer price allows for that gap, so we look at the phasing before we look at the asking price.",
    image: {
      src: acquisitionsImage,
      alt: "Hotel at night with some rooms lit and others dark",
      position: "62% 50%",
    },
    whatWeDo: [
      "Set the brief: market, budget, size and hold period.",
      "Look for hotels on and off the market.",
      "Screen the hotel, the property and the seller.",
      "Build the case for the price you offer.",
      "Coordinate legal, technical, tax and hospitality advisers.",
    ],
    whatWeCheck: [
      "Past trading and how steady it is.",
      "Room mix, average rate, occupancy and season.",
      "Operator, franchise, lease and management terms.",
      "Title, approvals, licences, building condition and works needed.",
      "Competing supply and who would buy it from you later.",
    ],
    whatYouGet: [
      "A written acquisition brief.",
      "A clear list of commercial and property risks.",
      "A price you can explain to a seller or a partner.",
    ],
    firstCall: "Target market, budget, key count and how long you plan to hold.",
    faq: [advisoryFaq.buyersAndSellers, advisoryFaq.hotelSize],
    mandateType: "Acquisition",
  },
  "hotel-sales": {
    seoTitle: "Hotel Sale Advisory",
    heading: "Sell a hotel in India",
    question: "What will a buyer ask for before the first site visit?",
    answer:
      "Usually three years of accounts, the title position, the licences and any operator agreement. Gaps in those papers slow a sale and give buyers a reason to cut the price. We find the gaps before a buyer does.",
    image: {
      src: salesImage,
      alt: "Hand going through a spread of printed papers on a dark table",
      position: "38% 50%",
    },
    whatWeDo: [
      "Check whether the hotel is ready to sell.",
      "Agree who should hear about it, and in what order.",
      "Prepare the sale note and the document list.",
      "Compare bids on certainty and timing as well as price.",
      "Support negotiation through to closing.",
    ],
    whatWeCheck: [
      "Ownership and who has authority to sell.",
      "Trading history, budgets and pending works.",
      "Licences, staff and supplier obligations.",
      "Operator, franchise, lease and brand agreements.",
      "Whether each buyer has the funds and can close.",
    ],
    whatYouGet: [
      "A sale file a serious buyer can work from.",
      "Fewer casual enquiries.",
      "Control over who knows the hotel is for sale.",
    ],
    firstCall: "Market, key count, ownership structure and preferred timing.",
    faq: [advisoryFaq.buyersAndSellers],
    mandateType: "Sale or disposition",
  },
  "hotel-valuation": {
    seoTitle: "Hotel Valuation and Feasibility",
    heading: "Know what a hotel is worth to you",
    question: "Two hotels charge the same room rate. Why is one worth more?",
    answer:
      "Because value follows profit, and rate is only the start. Occupancy, booking commissions, staffing, operator fees, pending works and the terms on the land can leave two hotels with the same rate and very different earnings.",
    image: {
      src: valuationImage,
      alt: "Two hotel buildings side by side, one stone and one with white arches",
      position: "50% 50%",
    },
    whatWeDo: [
      "Review revenue, occupancy, rate and margin assumptions.",
      "Compare income, comparable-sale and replacement-cost approaches.",
      "Test new-build feasibility.",
      "Model repositioning and operator changes.",
      "Show how price, cost, timing and debt change the result.",
    ],
    whatWeCheck: [
      "Accounts, budgets and management reports.",
      "Demand, competitors and new supply.",
      "Building condition and planned works.",
      "Operator fees, incentives and contract length.",
      "Where a formal valuation or specialist is needed.",
    ],
    whatYouGet: [
      "Every assumption, written down.",
      "A range, with the low case shown.",
      "Figures you can use in a negotiation or an investment committee.",
    ],
    firstCall: "Why you need the valuation, recent trading figures and planned works.",
    faq: [advisoryFaq.statutoryValuation],
    mandateType: "Valuation or feasibility",
  },
  "hotel-development": {
    seoTitle: "Hotel Development Advisory",
    heading: "Build, convert or finish a hotel",
    question: "Is the half-built hotel cheaper to finish than a new one is to start?",
    answer:
      "Sometimes. A standing structure can save time, but it also fixes the column grid, floor heights and service routes. If those do not suit a hotel, the saving goes into changing them. We test that before you commit to the site.",
    image: {
      src: developmentImage,
      alt: "Unfinished concrete building on a forested hillside",
      position: "50% 60%",
    },
    whatWeDo: [
      "Test the concept against demand in the market.",
      "Screen land and existing buildings.",
      "Review budget, phasing and funding need.",
      "Compare operator, brand and partnership routes.",
      "Keep the risk list and the order of work.",
    ],
    whatWeCheck: [
      "Title, access, zoning, permitted use and approvals.",
      "Condition of any existing structure.",
      "Build cost, contingency and programme.",
      "Demand, competing supply and season.",
      "Exit and stabilised trading cases.",
    ],
    whatYouGet: [
      "A feasibility note and project brief.",
      "A plain statement of what could go wrong.",
      "A better starting point for talks with operators and partners.",
    ],
    firstCall: "Site location, land status, approvals and target opening date.",
    faq: [advisoryFaq.newAndExisting, advisoryFaq.hotelSize],
    mandateType: "Greenfield development",
  },
  "hotel-ma": {
    seoTitle: "Hotel M&A Advisory",
    heading: "Buy, sell or merge a hotel company",
    question: "When a hotel changes hands, which operator agreements come with it?",
    answer:
      "It depends on what is being sold. In a share sale the company usually keeps its contracts, though many have change-of-control clauses. In an asset sale they often have to be transferred or signed again. That one point can change the price, so we settle it early, with your lawyers.",
    image: {
      src: maImage,
      alt: "Hotel tower with the word HOTEL in large letters down its side",
      position: "30% 62%",
    },
    whatWeDo: [
      "Define exactly what is in the deal.",
      "Identify and approach buyers or partners in confidence.",
      "Organise information by company, portfolio and hotel.",
      "Compare structures and how each affects value.",
      "Track diligence, negotiation and closing steps.",
    ],
    whatWeCheck: [
      "Shareholding, authority, debt and contingent liabilities.",
      "Brand, franchise, management and lease contracts.",
      "Portfolio trading, pipeline and works due.",
      "Tax, legal, employment and licence matters.",
      "What has to keep running after closing.",
    ],
    whatYouGet: [
      "A clear deal perimeter.",
      "A commercial case that ties strategy to value.",
      "One process for all advisers and parties.",
    ],
    firstCall: "What is in the deal, the ownership structure and the decision date.",
    faq: [advisoryFaq.buyersAndSellers],
    mandateType: "M&A",
  },
  "on-ground": {
    seoTitle: "On-Ground Hotel Support",
    heading: "Someone at the property when you cannot be",
    question: "Who has walked the site this month?",
    answer:
      "Reports age quickly. An approach road closes, a neighbour starts building, a promised repair does not happen. We visit, write down what we saw and chase what is still open.",
    image: {
      src: onGroundImage,
      alt: "Man walking a property with printed plans in his hands",
      position: "70% 62%",
    },
    whatWeDo: [
      "Plan site visits and record what we find.",
      "Coordinate with owners, operators and consultants.",
      "Follow up documents and approvals.",
      "Keep the timeline, issue list and decision log.",
      "Help with handover before and after closing.",
    ],
    whatWeCheck: [
      "Access, surroundings and local demand.",
      "Which documents exist and what is pending.",
      "Anything that needs a technical specialist.",
      "Who can decide, and how quickly they respond.",
      "Local limits on timing, access and works.",
    ],
    whatYouGet: [
      "Fewer gaps between the paperwork and the property.",
      "A dated record of who is doing what.",
      "Early warning when something could change the deal.",
    ],
    firstCall: "Location, stage of the project and the issue that needs a visit.",
    faq: [advisoryFaq.onGroundScope],
    mandateType: "On-ground advisory",
  },
};

export const advisoryServices: AdvisoryService[] = advisoryServiceSummaries.map(
  (summary) => ({ ...summary, ...details[summary.slug] }),
);

export type Director = {
  name: string;
  image: StaticImageData;
  summary: string;
  biography: string;
  linkedIn?: string;
};

export const directors: Director[] = [
  {
    name: "Narinder K Sood",
    image: narinderImage,
    summary: "Reviews the commercial terms and the people on the other side of the deal.",
    biography:
      "Narinder reviews the commercial side of each mandate. He looks hard at the other party, the quality of the decision being made and what could stop the deal closing.",
  },
  {
    name: "Abhiroop Bhattacharjee",
    image: abhiroopImage,
    summary: "Structures the transaction and runs the process.",
    biography:
      "Abhiroop structures the transaction and runs the process, across purchases, sales, development projects and company deals.",
  },
  {
    name: "Shivam Sood",
    image: shivamImage,
    summary: "Finds the opportunities and speaks to buyers and sellers.",
    biography:
      "Shivam finds opportunities, qualifies mandates and leads conversations with buyers and sellers.",
    linkedIn: "https://www.linkedin.com/in/shivamso/",
  },
];

export const mandateSteps = [
  {
    title: "Agree the brief",
    copy: "You tell us what you want to do, by when, and who else decides. If we are not the right firm, we say so.",
  },
  {
    title: "Test it",
    copy: "We look at the hotel, the numbers, the property papers available and the other party before anyone spends on full diligence.",
  },
  {
    title: "Run the deal",
    copy: "We keep lawyers, tax advisers, engineers and the other side moving on one list of open points.",
  },
];
