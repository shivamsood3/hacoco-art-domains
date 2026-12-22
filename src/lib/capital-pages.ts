// Words and photographs for hacococapital.com. Articles and form fields are in
// capital-content.ts.
import type { StaticImageData } from "next/image";

import delhi from "../../public/images/capital/delhi-skyline.jpg";
import pen from "../../public/images/capital/fountain-pen.jpg";
import frontDoor from "../../public/images/capital/front-door.jpg";
import houseGate from "../../public/images/capital/house-gate.jpg";
import offices from "../../public/images/capital/income-offices.jpg";
import plots from "../../public/images/capital/land-plots.jpg";
import table from "../../public/images/capital/library-table.jpg";
import tower from "../../public/images/capital/office-tower.jpg";
import house from "../../public/images/capital/private-house.jpg";
import villa from "../../public/images/capital/redevelopment-villa.jpg";
import signing from "../../public/images/capital/signing.jpg";
import towers from "../../public/images/capital/two-towers.jpg";
import hotel from "../../public/images/advisory/lobby-green-marble.jpg";

export type Side = "capital" | "property";

/** What a page opens with. The page before it ends with the same picture. */
export type PageOpening = {
  href: string;
  title: string;
  intro: string;
  side: Side;
  image: StaticImageData;
  alt: string;
};

export const pages = {
  capital: {
    href: "/capital",
    title: "If you have capital",
    intro:
      "Tell us what you want to own. We look for it privately, check it, and show you only what fits.",
    side: "capital",
    image: tower,
    alt: "Red-brown office building against a blue sky",
  },
  property: {
    href: "/transactions",
    title: "If you have a property",
    intro:
      "Sell it, find a partner or bring in a builder, without putting it on the open market.",
    side: "property",
    image: houseGate,
    alt: "House at the top of a drive behind a closed gate",
  },
  deals: {
    href: "/strategies",
    title: "The deals we work on",
    intro:
      "A leased office, a plot of land and a family settlement need different questions. These are the ones we ask.",
    side: "capital",
    image: towers,
    alt: "Two striped towers facing each other across open sky",
  },
  family: {
    href: "/family-offices",
    title: "For family offices",
    intro:
      "Property often sits next to family, business and tax decisions. We work with your team and your advisers.",
    side: "property",
    image: table,
    alt: "Long table and chairs in a private library",
  },
  insights: {
    href: "/insights",
    title: "Notes on property deals",
    intro: "Short reads on buying, selling and checking large properties.",
    side: "capital",
    image: pen,
    alt: "Fountain pen writing on lined paper",
  },
  about: {
    href: "/about",
    title: "We sit between the two sides",
    intro:
      "Hacoco Capital is the private transactions arm of Hacoco. We take on large or complicated property deals, a few at a time.",
    side: "property",
    image: delhi,
    alt: "Delhi skyline and the Lotus Temple beyond a green ridge",
  },
  hotels: {
    href: "/hospitality",
    title: "Buying or selling a hotel?",
    intro: "Our hotel team works as Hacoco Advisory, with its own website.",
    side: "property",
    image: hotel,
    alt: "Hotel lobby in green marble",
  },
} satisfies Record<string, PageOpening>;

export const capitalMenu = [
  { label: "For capital", href: "/capital" },
  { label: "For owners", href: "/transactions" },
  { label: "Deals", href: "/strategies" },
  { label: "Family offices", href: "/family-offices" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
];

type Item = { title: string; copy: string };

export type Deal = {
  slug: string;
  name: string;
  metaTitle: string;
  lead: string;
  image: StaticImageData;
  alt: string;
  capital: string;
  property: string;
  value: string;
  checks: string[];
  mistake: string;
  decline: string;
  /** Slug of the article to read next. */
  insight: string;
};

export const deals: Deal[] = [
  {
    slug: "private-acquisitions",
    name: "Private purchases",
    metaTitle: "Private Property Acquisitions",
    lead: "Buying a large home, a commercial building or land from an owner who has not advertised it.",
    image: house,
    alt: "Modern Indian house lit up at dusk",
    capital: "Tell us what you want to own. We speak to owners privately and drop the weak options early.",
    property: "Sell without advertising it. We check who is asking before they hear about your property.",
    value:
      "How rare the property is, what it would cost to replace, why the owner is selling, what similar properties sold for and how easily you could sell it again.",
    checks: [
      "The title, and the seller's right to sell",
      "Prices of similar sales",
      "Access and possession",
      "Tax and legal points for your advisers",
      "Whether the seller's timing is realistic",
    ],
    mistake:
      "Private does not mean better. A private property still has to justify its price, its papers and your way out.",
    decline:
      "The brief is vague, the seller has no authority, nothing supports the price, or the property would do better with public marketing.",
    insight: "private-real-estate-capital-needs-a-mandate-before-a-market",
  },
  {
    slug: "income-assets",
    name: "Income property",
    metaTitle: "Income Property and Leased Assets",
    lead: "Offices, shops and other buildings bought for the rent they pay.",
    image: offices,
    alt: "Glass office buildings beside a busy expressway",
    capital: "We look at the tenant, the lease and who would buy it next before we look at the yield.",
    property: "We set out the rent, the lease and the running costs so a buyer can check them quickly.",
    value:
      "How secure the rent is, how strong the tenant is, how the lease is written, what the building costs to run and what the next buyer will pay.",
    checks: [
      "The lease, lock-in, deposit and rent increases",
      "The tenant's finances and reasons to stay",
      "Empty space and how fast it would let",
      "The building's condition and compliance",
      "How many buyers there would be later",
    ],
    mistake:
      "A higher yield is not always a better deal. It may be paying you for weaker rent or a building that is hard to sell.",
    decline:
      "The rent is overstated, the lease is unclear, the tenant would be hard to replace, or the price ignores the risk.",
    insight: "income-assets-why-wale-can-matter-more-than-headline-yield",
  },
  {
    slug: "land",
    name: "Land",
    metaTitle: "Land Acquisition and Sale",
    lead: "Plots and larger parcels, held for the long term or bought to build on.",
    image: plots,
    alt: "Aerial view of marked-out plots among houses and fields",
    capital: "We look into title, access and permitted use, and how you would sell the land later.",
    property: "We gather the records a serious buyer asks for and tell you what is missing.",
    value:
      "Clean title, road access and frontage, what may be built there, what is planned nearby and who would want it next.",
    checks: [
      "Revenue records, title chain and mutation",
      "Loans, claims and court cases",
      "Zoning and permitted use",
      "Road access and boundaries on the ground",
      "Who controls the land today",
    ],
    mistake:
      "Cheap land can turn out expensive if the title, the access or the permitted use is weak.",
    decline:
      "The title cannot be reviewed, the boundaries are unclear, the access is informal, or the whole case rests on a new road.",
    insight: "land-title-access-permitted-use-price-per-acre",
  },
  {
    slug: "development-redevelopment",
    name: "Redevelopment",
    metaTitle: "Development and Redevelopment",
    lead: "Rebuilding, extending or changing the use of a property, usually with a builder or a partner.",
    image: villa,
    alt: "Old villa wrapped in scaffolding",
    capital: "We test approvals, building cost and demand before you back the project.",
    property: "We look for a builder or a capital partner who can finish what they propose.",
    value:
      "What the land is worth after every cost, what may be built, how fast it would sell and whether the partner can deliver.",
    checks: [
      "Title and planning position",
      "Approvals needed and how long they take",
      "Building cost, with room for overruns",
      "Demand for the finished property",
      "The builder's record",
    ],
    mistake:
      "More built-up area does not add value if the approvals, the cost or the demand are uncertain.",
    decline:
      "The owners do not agree, the approvals are unrealistic, or the numbers work only at the best possible price.",
    insight: "south-delhi-redevelopment-residual-land-value",
  },
  {
    slug: "special-situations",
    name: "Complicated situations",
    metaTitle: "Special Situations in Real Estate",
    lead: "Property held up by a dispute, a deadline, a family settlement or an unfinished project.",
    image: signing,
    alt: "Hand with a pen above a set of papers",
    capital: "A partner leaving, a family settlement, a stalled project. We work out what can be solved.",
    property: "We help you set out the problem plainly and approach the few people who can solve it.",
    value:
      "Whether the problem can be solved, by whom, in what order, and whether the price allows for it.",
    checks: [
      "Who owns it and who can sign",
      "Loans, claims and court cases",
      "Papers that are missing",
      "What each side wants, and by when",
      "What must be settled before money moves",
    ],
    mistake: "Complicated does not mean cheap. Some problems only make a deal less likely to close.",
    decline:
      "The facts are unclear, the parties do not agree, or the deal depends on pressure instead of a solution.",
    insight: "special-situations-complexity-value-risk",
  },
  {
    slug: "private-disposition-advisory",
    name: "Private sales",
    metaTitle: "Private Property Sales",
    lead: "Selling all or part of a large property without telling the whole market.",
    image: frontDoor,
    alt: "Front door of a town house at the top of stone steps",
    capital: "You hear about properties whose owners are ready to talk, with the facts set out first.",
    property: "We prepare the price, the papers and the story, then approach a short list of buyers.",
    value:
      "Good preparation, buyers who can pay, evidence for the price and control over who knows what.",
    checks: [
      "Who owns it and who can agree a sale",
      "The title and who occupies it",
      "Evidence for the price",
      "Which buyers to approach, and which to avoid",
      "What may be shared, and when",
    ],
    mistake:
      "Showing a large property to more people does not always raise the price. Shown too early, it can lower it.",
    decline:
      "The owners do not agree, the price cannot be supported, or the property needs mass marketing.",
    insight: "private-dispositions-uncontrolled-circulation",
  },
];

export function dealOpening(deal: Deal, index: number): PageOpening {
  return {
    href: `/strategies/${deal.slug}`,
    title: deal.name,
    intro: deal.lead,
    side: index % 2 ? "capital" : "property",
    image: deal.image,
    alt: deal.alt,
  };
}

export const capitalFirstQuestions: Item[] = [
  { title: "What is it for?", copy: "Rent, growth, safety, or something to build on." },
  { title: "Where, and how much?", copy: "The places you know, a rough budget and how long you would hold it." },
  { title: "What would you refuse?", copy: "Shared ownership, short leases, unclear access. Writing it down saves time." },
  { title: "Who decides?", copy: "You, a family, a committee. It sets how fast we can move." },
];

export const capitalChecks: Item[] = [
  { title: "The other side", copy: "Who owns or controls the property, and whether they can close on the terms they offer." },
  { title: "The papers", copy: "What your lawyers and advisers must review before you commit to a price." },
  { title: "The place", copy: "Who would rent it or buy it next, and what could make it hard to sell." },
  { title: "The fit", copy: "Whether it suits your budget, your timing and the amount of work you want to take on." },
];

export const ownerOptions: Item[] = [
  { title: "Sell it", copy: "A full sale to a buyer we have checked." },
  { title: "Sell part of it", copy: "Bring someone in for a share and keep the rest." },
  { title: "Find a partner", copy: "Capital for a property or project you want to keep." },
  { title: "Build with someone", copy: "A joint development with a builder who can finish it." },
];

export const ownerPreparation: Item[] = [
  { title: "The price", copy: "What supports it, and what a careful buyer will question." },
  { title: "The papers", copy: "Title, tenancy and possession, and anything still missing." },
  { title: "The limits", copy: "What can be shared, with whom, and what needs an agreement first." },
  { title: "The voice", copy: "One person who is allowed to speak and negotiate for the owners." },
];

export const familyRules: Item[] = [
  { title: "Who decides", copy: "We find out who owns, controls or approves the deal before anything sensitive is shared." },
  { title: "Who sees it", copy: "Details go only to people who need them, and only with permission." },
  { title: "Who is paid", copy: "We discuss roles, fees and known conflicts before the work starts." },
  { title: "When to stop", copy: "If the facts, the papers or the price do not hold up, we say so and stop." },
];

export const familyPapers: Item[] = [
  { title: "The brief", copy: "What the family wants, the budget, the timing, what is ruled out and who approves." },
  { title: "A note on each property", copy: "Why it is for sale, what supports the price, the risks and the open questions." },
  { title: "A list of checks", copy: "Papers received, papers missing and which specialist is looking at what." },
  { title: "A record of decisions", copy: "What was decided, on what terms, and why you went ahead or stopped." },
];

export const familyQuestions = [
  {
    question: "Do you manage family office money?",
    answer:
      "No. We do not hold client money or run a fund. We find, check and support property deals under an agreed mandate.",
  },
  {
    question: "Can you work with our investment committee or adviser?",
    answer:
      "Yes. We work with principals, family office teams, investment officers, lawyers and tax advisers, as long as it is clear who decides.",
  },
  {
    question: "What do you need to begin?",
    answer:
      "Your aim, the location, the type of property, a rough budget, how long you would hold it, anything ruled out and who can approve a deal.",
  },
  {
    question: "How do you share private properties?",
    answer:
      "One at a time, after we know it fits and we have permission. Detailed papers stay confidential, and your own advisers should check them.",
  },
  {
    question: "Do you give legal, tax or investment advice?",
    answer:
      "No. Legal, tax, valuation, technical and investment advice should come from qualified professionals you appoint.",
  },
];

export const dealSteps: Item[] = [
  { title: "Understand", copy: "The property, the money, the people and what each side wants." },
  { title: "Check", copy: "The numbers, the title, the papers and the market." },
  { title: "Prepare", copy: "One clear note, including what is still unknown." },
  { title: "Introduce", copy: "A few suitable people, never a mass mailing." },
  { title: "Close", copy: "Diligence, negotiation and the steps to signing." },
];

export const clients: Item[] = [
  { title: "Family offices", copy: "Who want fewer properties and a clearer view of the risks." },
  { title: "Founders", copy: "Who are making a property decision alongside a business or a sale." },
  { title: "Indians living abroad", copy: "Who need the papers and the people checked before they travel." },
  { title: "Owners and families", copy: "Who want to prepare a sale before anyone talks about it." },
  { title: "Builders and developers", copy: "Who need land, approvals and capital looked at together." },
  { title: "Advisers", copy: "Who have a real mandate, reliable facts and the authority to act." },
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
