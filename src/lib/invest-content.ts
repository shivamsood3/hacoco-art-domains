import { photos, type Photo } from "./invest-photos";

export const investMenu = [
  { label: "Land", href: "/services/north-india-land-acquisition" },
  { label: "Family offices", href: "/family-offices" },
  { label: "Services", href: "/services" },
  { label: "Markets", href: "/markets" },
  { label: "Opportunities", href: "/listings" },
  { label: "Intelligence", href: "/market-intelligence" },
  { label: "About", href: "/about" },
];

/** Every service and market page: its heading, opening, picture and links. */
export type PagePlan = {
  /** The large heading. */
  name: string;
  /** The name in a list of pages. */
  short: string;
  intro: string;
  photo?: Photo;
  /** Places to mark on the map around Delhi, when that says more than a photo. */
  map?: PlaceName[];
  listings: string[];
  articles: string[];
  pages: string[];
};

/** Straight-line position from Connaught Place, worked out in the map component. */
export const places = {
  Delhi: { lat: 28.6328, lon: 77.2197 },
  Baghpat: { lat: 28.944, lon: 77.218, href: "/markets/baghpat-haridwar-belt" },
  Haridwar: { lat: 29.9457, lon: 78.1642, href: "/markets/baghpat-haridwar-belt" },
  Dehradun: { lat: 30.3165, lon: 78.0322, href: "/markets/dehradun-foothills" },
  Jewar: { lat: 28.122, lon: 77.557, href: "/markets/jewar-yeida-land" },
  Neemrana: { lat: 27.988, lon: 76.388, href: "/markets/neemrana-dmic" },
} as const;
export type PlaceName = keyof typeof places;

const guides = {
  land: "north-india-land-acquisition-growth-corridors",
  delhi: "south-delhi-property-investment-guide-defence-colony-gk-vasant-vihar",
  goa: "goa-real-estate-second-homes-villas-investment-guide",
  dubai: "dubai-real-estate-free-zone-company-setup-investor-guide",
  offPlan: "primary-off-plan-property-investment-delhi-ncr-goa-dubai-uae",
  planning: "india-real-estate-allocation-south-delhi-dubai-goa-land",
};

const land = {
  baghpat: "baghpat-khekra-50-acre-mixed-use-land",
  haridwar: "haridwar-dehradun-expressway-land",
  neemrana: "neemrana-rajasthan-land",
  jaipur: "jaipur-rajasthan-67-acre-land",
  alwar: "delhi-alwar-road-land-parcel",
};
const delhiHomes = ["defence-colony-b-block-bungalow", "jor-bagh-villa", "golf-links-freehold-plot"];
const goaHomes = ["siolim-goa-luxury-villa", "anjuna-goa-3bhk-villa"];
const dubaiHomes = ["dubai-marina-duplex-apartment"];

export const servicePlans: Record<string, PagePlan> = {
  "north-india-land-acquisition": {
    name: "Land in North India",
    short: "Land",
    intro:
      "We find land, check it on the ground and in the records, and tell you what we would worry about. For companies, developers and families.",
    map: ["Baghpat", "Haridwar", "Dehradun", "Jewar", "Neemrana"],
    listings: [land.baghpat, land.jaipur, land.alwar, land.neemrana],
    articles: [guides.land],
    pages: [
      "/markets/baghpat-haridwar-belt",
      "/markets/neemrana-dmic",
      "/markets/jewar-yeida-land",
      "/markets/dehradun-foothills",
    ],
  },
  "south-delhi-prime-homes-builder-floors": {
    name: "Homes and builder floors in South Delhi",
    short: "South Delhi homes",
    intro:
      "Defence Colony, Greater Kailash, Vasant Vihar, Panchsheel Park and the colonies around them. You see fewer homes, and the right ones.",
    photo: photos.jorBagh,
    listings: delhiHomes,
    articles: [guides.delhi],
    pages: ["/markets/south-delhi-homes", "/services/remote-acquisition-support"],
  },
  "dubai-property-investment": {
    name: "Buying property in Dubai",
    short: "Dubai property",
    intro:
      "Ready homes, new projects and family communities. We compare the developer, the yearly costs and who would rent or buy it after you.",
    photo: photos.dubai,
    listings: dubaiHomes,
    articles: [guides.dubai, guides.offPlan],
    pages: ["/markets/dubai-property", "/services/dubai-free-zone-company-setup"],
  },
  "goa-villas-second-homes": {
    name: "Villas and second homes in Goa",
    short: "Goa villas",
    intro:
      "A house you will use, that someone can look after and rent when you are away. We check the papers and the running costs first.",
    photo: photos.goa,
    listings: goaHomes,
    articles: [guides.goa],
    pages: ["/markets/goa-villas", "/services/remote-acquisition-support"],
  },
  "off-plan-property-investments": {
    name: "Buying off plan",
    short: "Off plan property",
    intro:
      "New projects in Delhi NCR, Goa and Dubai, bought before they are finished. We look at who is building, what you pay when, and what it will be worth complete.",
    photo: photos.gurugram,
    listings: [],
    articles: [guides.offPlan, guides.dubai],
    pages: ["/markets/delhi-ncr-off-plan", "/markets/dubai-property", "/markets/goa-villas"],
  },
  "remote-acquisition-support": {
    name: "Buying from abroad",
    short: "Buying from abroad",
    intro:
      "For NRIs and buyers overseas. We narrow the list, walk the property on video, collect the papers and line up the professionals before you book a flight.",
    listings: ["panchsheel-park-800-sq-yd-new-build", "siolim-goa-luxury-villa"],
    articles: [guides.planning, guides.delhi],
    pages: ["/services/south-delhi-prime-homes-builder-floors", "/services/goa-villas-second-homes"],
  },
  "dubai-free-zone-company-setup": {
    name: "Setting up a company in a Dubai free zone",
    short: "Dubai company setup",
    intro:
      "Choose the free zone for the work you will do. We help you prepare the brief, the papers, the visas and the bank, with the right local providers.",
    listings: [],
    articles: [guides.dubai],
    pages: ["/services/dubai-property-investment", "/markets/dubai-property"],
  },
  "france-vineyard-opportunities": {
    name: "Vineyards in France",
    short: "French vineyards",
    intro:
      "Now and then, for families who want land, a business and a place to go. It is farming first, so specialists review every one.",
    photo: photos.burgundy,
    listings: [],
    articles: [guides.planning],
    pages: ["/markets/france-vineyards", "/family-offices"],
  },
};

export const marketPlans: Record<string, PagePlan> = {
  "south-delhi-homes": {
    name: "Homes in South Delhi",
    short: "South Delhi",
    intro:
      "Builder floors, bungalows and plots in the old colonies. The value is in the block, the lane and your share of the land.",
    photo: photos.defenceColony,
    listings: ["defence-colony-b-block-bungalow", "jor-bagh-villa", "panchsheel-park-800-sq-yd-new-build", "golf-links-freehold-plot"],
    articles: [guides.delhi],
    pages: ["/services/south-delhi-prime-homes-builder-floors", "/services/remote-acquisition-support"],
  },
  "delhi-ncr-off-plan": {
    name: "New projects in Delhi NCR",
    short: "Delhi NCR",
    intro:
      "Gurugram, Dwarka Expressway, Noida and Greater Noida. The question is what the finished home will compete with, not how good the launch looks.",
    photo: photos.gurugram,
    listings: [],
    articles: [guides.offPlan],
    pages: ["/services/off-plan-property-investments", "/markets/jewar-yeida-land"],
  },
  "dubai-property": {
    name: "Property in Dubai",
    short: "Dubai",
    intro:
      "Many markets in one city. A flat in the Marina, a family villa and a new launch each have different tenants, costs and buyers.",
    photo: photos.dubai,
    listings: dubaiHomes,
    articles: [guides.dubai, guides.offPlan],
    pages: ["/services/dubai-property-investment", "/services/dubai-free-zone-company-setup"],
  },
  "goa-villas": {
    name: "Villas in Goa",
    short: "Goa",
    intro:
      "Goa changes village by village. The right house has clear papers, a proper road, and someone good to run it.",
    photo: photos.goa,
    listings: goaHomes,
    articles: [guides.goa],
    pages: ["/services/goa-villas-second-homes", "/services/remote-acquisition-support"],
  },
  "jewar-yeida-land": {
    name: "Land near Jewar",
    short: "Jewar",
    intro:
      "The airport and the Yamuna Expressway bring attention. They do not lift every plot, so we start with the road, the title and the permitted use.",
    map: ["Jewar"],
    listings: [land.alwar],
    articles: [guides.land],
    pages: ["/services/north-india-land-acquisition", "/markets/delhi-ncr-off-plan"],
  },
  "baghpat-haridwar-belt": {
    name: "Land in Baghpat and Haridwar",
    short: "Baghpat and Haridwar",
    intro:
      "Two very different places on the way from Delhi to the hills. Baghpat is about access to the city. Haridwar is about visitors and second homes.",
    map: ["Baghpat", "Haridwar"],
    listings: [land.baghpat, land.haridwar],
    articles: [guides.land],
    pages: ["/services/north-india-land-acquisition", "/markets/dehradun-foothills"],
  },
  "neemrana-dmic": {
    name: "Land in Neemrana",
    short: "Neemrana",
    intro:
      "Factories, warehouses and the highway. Good land here is land a company could use, not only land that is near one.",
    map: ["Neemrana"],
    listings: [land.neemrana, land.alwar],
    articles: [guides.land],
    pages: ["/services/north-india-land-acquisition", "/markets/baghpat-haridwar-belt"],
  },
  "dehradun-foothills": {
    name: "Land in the Dehradun foothills",
    short: "Dehradun foothills",
    intro:
      "For a family house, a small retreat or a quiet long hold. The view comes last. The slope, the road, the water and the permissions come first.",
    photo: photos.mussoorie,
    map: ["Dehradun"],
    listings: [land.haridwar],
    articles: [guides.land],
    pages: ["/services/north-india-land-acquisition", "/markets/baghpat-haridwar-belt"],
  },
  "france-vineyards": {
    name: "Vineyards in France",
    short: "France",
    intro:
      "Land, a business and a family place in one. It suits patient owners who are ready for farming, staff and French rules.",
    photo: photos.burgundy,
    listings: [],
    articles: [guides.planning],
    pages: ["/services/france-vineyard-opportunities", "/family-offices"],
  },
};

/** The name of any page we link to by address. */
export function pageName(href: string) {
  const [, section, slug] = href.split("/");
  const plan = (section === "services" ? servicePlans : marketPlans)[slug];
  if (plan) return plan.name;
  const name = {
    "/services": "Everything we do",
    "/markets": "Where we look",
    "/listings": "Land, homes and buildings for sale",
    "/family-offices": "Buying for a family office",
    "/about": "About us",
    "/contact": "Tell us what you want to buy",
  }[href];
  if (!name) throw new Error(`Unknown page: ${href}`);
  return name;
}
