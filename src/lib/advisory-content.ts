import type { StaticImageData } from "next/image";

import acquisitionsImage from "../../public/images/advisory/acquisitions-lit-rooms.jpg";
import leasingImage from "../../public/images/advisory/leasing-empty-pool.jpg";
import partnersImage from "../../public/images/advisory/ma-hotel-sign.jpg";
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
  /** What we do for each side of the deal. */
  sides: Array<{ who: string; copy: string }>;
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
    seoTitle: "Hotel Acquisition and M&A Advisory",
    heading: "Buy a hotel, or a hotel company",
    question: "How many rooms can you still sell during the refurbishment?",
    answer:
      "Most purchases come with works. Every room closed for refurbishment earns nothing while wages and interest carry on. A sound offer price allows for that gap, so we look at the phasing before we look at the asking price.",
    image: {
      src: acquisitionsImage,
      alt: "Hotel at night with some rooms lit and others dark",
      position: "62% 50%",
    },
    sides: [
      {
        who: "Buying",
        copy: "We look for hotels on and off the market, check them and build the case for your offer.",
      },
      {
        who: "Selling a stake or a company",
        copy: "We agree what is in the deal, approach buyers in confidence and compare their terms.",
      },
    ],
    whatWeDo: [
      "Set the brief: market, budget, size and hold period.",
      "Look for hotels and hotel companies on and off the market.",
      "Screen the hotel, the property and the other side.",
      "Compare an asset sale with a share sale.",
      "Coordinate legal, technical, tax and hospitality advisers.",
    ],
    whatWeCheck: [
      "Past trading and how steady it is.",
      "Title, approvals, licences, building condition and works needed.",
      "Operator, franchise, lease and management terms.",
      "Shareholding, debt and other liabilities in a company deal.",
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
  "hotel-valuation": {
    seoTitle: "Hotel Valuation Advisory",
    heading: "Know what a hotel is worth to you",
    question: "Two hotels charge the same room rate. Why is one worth more?",
    answer:
      "Because value follows profit, and rate is only the start. Occupancy, booking commissions, staffing, operator fees, pending works and the terms on the land can leave two hotels with the same rate and very different earnings.",
    image: {
      src: valuationImage,
      alt: "Two hotel buildings side by side, one stone and one with white arches",
      position: "50% 50%",
    },
    sides: [
      {
        who: "Before you buy",
        copy: "We work out what the hotel earns, what it needs spent on it and what that makes it worth to you.",
      },
      {
        who: "Before you sell",
        copy: "We give you a price range you can explain to a buyer, with the low case shown.",
      },
    ],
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
  "hotel-leasing": {
    seoTitle: "Hotel Leasing Advisory",
    heading: "Lease a hotel, or lease yours out",
    question: "Who pays the rent when the hotel is empty?",
    answer:
      "That depends on how the lease is written. With a fixed rent, the operator carries the quiet months. With a share of revenue, the owner feels them too. Many leases mix the two, so we test the rent against a poor season as well as a good one.",
    image: {
      src: leasingImage,
      alt: "Empty loungers beside a hotel pool",
      position: "50% 55%",
    },
    sides: [
      {
        who: "Leasing out your hotel",
        copy: "We look for operators who suit the property and compare the rent and terms they offer.",
      },
      {
        who: "Taking a hotel on lease",
        copy: "We look for hotels that fit your brief, check them and negotiate the terms.",
      },
    ],
    whatWeDo: [
      "Set the brief with the owner or the operator.",
      "Look for a match and check it before you meet.",
      "Compare fixed rent, revenue share and a mix of the two.",
      "Agree who pays for repairs, equipment and refurbishment.",
      "Support the talks until the terms are agreed.",
    ],
    whatWeCheck: [
      "Title, licences and the owner's right to lease.",
      "Condition of the building and equipment.",
      "Past trading, season and local demand.",
      "The operator's record and ability to pay.",
      "Deposit, lock-in, renewal and exit terms.",
    ],
    whatYouGet: [
      "Offers set out side by side.",
      "A rent tested against good and poor months.",
      "A clear list of who is responsible for what.",
    ],
    firstCall: "Location, key count, whether you own or operate, and when the hotel is available or needed.",
    faq: [advisoryFaq.buyersAndSellers, advisoryFaq.confidentiality],
    mandateType: "Leasing",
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
    sides: [
      {
        who: "Selling",
        copy: "We prepare the papers, agree who hears about it and compare offers on certainty as well as price.",
      },
      {
        who: "Buying",
        copy: "We check the papers and the asking price, and negotiate for you.",
      },
    ],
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
  "hotel-brand-partners": {
    seoTitle: "Hotel Brand and Management Partners",
    heading: "Find the right brand or operator",
    question: "Whose name should be on the building?",
    answer:
      "A brand can bring bookings and set standards. It also brings fees, a long contract and a say in how the hotel is run. For some owners a smaller operator suits better. We compare the routes with you before you commit to one.",
    image: {
      src: partnersImage,
      alt: "Hotel tower with the word HOTEL in large letters down its side",
      position: "30% 62%",
    },
    sides: [
      {
        who: "Hotel and land owners",
        copy: "We work out which brands and operators suit your property, set up the meetings and compare what they offer.",
      },
      {
        who: "Brands and operators",
        copy: "We look for owners in the places you want to grow, and check each hotel against your brief before you meet.",
      },
    ],
    whatWeDo: [
      "Set the brief and the kind of partner you want.",
      "Prepare a confidential profile of the hotel or land.",
      "Compare management, franchise and joint venture routes.",
      "Set up meetings that you approve first.",
      "Support the talks until the term sheet is agreed.",
    ],
    whatWeCheck: [
      "Title, land use, access and approvals.",
      "Condition of the building, or what the land could support.",
      "Brand fees, contract length and exit terms.",
      "What the brand asks you to spend on the property.",
      "How ready each side is to sign.",
    ],
    whatYouGet: [
      "A shortlist of partners that suit the property.",
      "A profile a development team can assess.",
      "Offers compared side by side.",
    ],
    firstCall: "Location, key count or land area, and what you want from a partner.",
    faq: [advisoryFaq.landowners, advisoryFaq.confidentiality],
    mandateType: "Brand or management partner",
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
      "Abhiroop structures the transaction and runs the process, across purchases, sales, leases and company deals.",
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
