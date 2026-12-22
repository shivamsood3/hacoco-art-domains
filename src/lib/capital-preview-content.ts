// Words and photos shared by the two Hacoco Capital home page previews,
// so the only thing that differs between them is the design.
import type { StaticImageData } from "next/image";

import gate from "../../public/images/capital/closed-gate.jpg";
import offices from "../../public/images/capital/income-offices.jpg";
import plots from "../../public/images/capital/land-plots.jpg";
import house from "../../public/images/capital/private-house.jpg";
import villa from "../../public/images/capital/redevelopment-villa.jpg";

export const capitalContact = {
  email: "advisory@hacococapital.com",
  invest: "/private-desk?route=capital",
  property: "/private-desk?route=transaction",
};

export const capitalMenu = [
  { label: "Strategies", href: "/strategies" },
  { label: "Family offices", href: "/family-offices" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
];

export type DealType = {
  name: string;
  href: string;
  image: StaticImageData;
  alt: string;
  capital: string;
  property: string;
};

export const dealTypes: DealType[] = [
  {
    name: "Private purchases",
    href: "/strategies/private-acquisitions",
    image: house,
    alt: "Modern Indian house lit up at dusk",
    capital: "Tell us what you want to own. We speak to owners privately and drop the weak options early.",
    property: "Sell without advertising it. We check who is asking before they hear about your property.",
  },
  {
    name: "Income property",
    href: "/strategies/income-assets",
    image: offices,
    alt: "Glass office buildings beside a busy expressway",
    capital: "We look at the tenant, the lease and who would buy it next before we look at the yield.",
    property: "We set out the rent, the lease and the running costs so a buyer can check them quickly.",
  },
  {
    name: "Land",
    href: "/strategies/land",
    image: plots,
    alt: "Aerial view of marked-out plots among houses and fields",
    capital: "We look into title, access and permitted use, and how you would sell the land later.",
    property: "We gather the records a serious buyer asks for and tell you what is missing.",
  },
  {
    name: "Redevelopment",
    href: "/strategies/development-redevelopment",
    image: villa,
    alt: "Old villa wrapped in scaffolding",
    capital: "We test approvals, building cost and demand before you back the project.",
    property: "We look for a builder or a capital partner who can finish what they propose.",
  },
  {
    name: "Complicated situations",
    href: "/strategies/special-situations",
    image: gate,
    alt: "Closed iron gate across an overgrown path",
    capital: "A partner leaving, a family settlement, a stalled project. We work out what can be solved.",
    property: "We help you set out the problem plainly and approach the few people who can solve it.",
  },
];

export const familyOffices = {
  title: "For family offices",
  copy: "Property often sits next to family, business and tax decisions. We work with your team and your advisers, and we agree four things first.",
  rules: [
    {
      title: "Who decides",
      copy: "We find out who owns, controls or approves the deal before anything sensitive is shared.",
    },
    {
      title: "Who sees it",
      copy: "Details go only to people who need them, and only with permission.",
    },
    {
      title: "Who is paid",
      copy: "We discuss roles, fees and known conflicts before the work starts.",
    },
    {
      title: "When to stop",
      copy: "If the facts, the papers or the price do not hold up, we say so and stop.",
    },
  ],
};

export const dealSteps = [
  { title: "Understand", copy: "The property, the money, the people and what each side wants." },
  { title: "Check", copy: "The numbers, the title, the papers and the market." },
  { title: "Prepare", copy: "One clear note, including what is still unknown." },
  { title: "Introduce", copy: "A few suitable people, never a mass mailing." },
  { title: "Close", copy: "Diligence, negotiation and the steps to signing." },
];

export const capitalPerson = {
  name: "Shivam Sood",
  copy: "Shivam leads our private conversations with buyers, owners and capital partners.",
  linkedIn: "https://www.linkedin.com/in/shivamso/",
};

export const capitalQuestions = [
  {
    question: "Do you manage money?",
    answer:
      "No. We do not hold client money, manage funds or lend. We find, check and support property deals under an agreed mandate.",
  },
  {
    question: "Can you work with our own advisers?",
    answer:
      "Yes. We work alongside your family office team, investment committee, lawyers and tax advisers. We do not replace them.",
  },
  {
    question: "What do you need to start?",
    answer:
      "Your aim, the location, the type of property, a rough budget, your timing and who has the final say.",
  },
  {
    question: "Why are there no listings here?",
    answer:
      "Because the mandates are private. We share details only when there is a fit and we have permission.",
  },
];

export const capitalNotice =
  "Hacoco Capital does not manage funds, lend, or act as a regulated investment adviser. Photographs are illustrative and do not show client properties.";
