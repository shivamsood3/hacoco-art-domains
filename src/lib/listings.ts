import { photos, type Photo } from "./invest-photos";

type Kind = "land" | "delhi" | "goa" | "dubai";

export type InvestorListing = {
  slug: string;
  /** Used for the page title and search results. */
  title: string;
  location: string;
  summary: string;
  /** Shown on the page. */
  name: string;
  short: string;
  line: string;
  about: string[];
  points: string[];
  price: string;
  status: string;
  category: string;
  size?: string;
  bedrooms?: string;
  bathrooms?: string;
  kind: Kind;
  /** Only a photo of this property, or one marked with `area`. */
  photo?: Photo;
  /** Drawn to scale when there is no photo. */
  plot?: { amount: number; unit: "acres" | "sq yd" };
};

export const investorListings: InvestorListing[] = [
  {
    slug: "baghpat-khekra-50-acre-mixed-use-land",
    title: "50 acre mixed-use land mandate in Baghpat",
    location: "Khekra, Baghpat, Uttar Pradesh",
    summary:
      "A substantial contiguous holding on the Delhi-Dehradun growth corridor, with direct national-highway frontage, expressway access and mixed-use planning context under the applicable master plan.",
    name: "50 acres in Khekra, Baghpat",
    short: "Khekra, Baghpat",
    line: "50 acres on the national highway",
    about: [
      "About 50 acres in one piece, on the national highway and close to the Delhi Dehradun expressway. The land is vacant and broadly level.",
      "The master plan points to mixed use, so it could suit an institution, warehousing, shops and offices, homes, or a mix. Each of these needs its own approvals.",
    ],
    points: [
      "Buy it outright, or develop it together with the owner",
      "Direct approach from the highway",
      "Survey, revenue, planning and ownership papers are available to serious buyers",
    ],
    price: "Price on request",
    status: "Open to enquiries",
    category: "Land",
    size: "About 50 acres, in one piece",
    kind: "land",
    photo: photos.aerial,
    plot: { amount: 50, unit: "acres" },
  },
  {
    slug: "defence-colony-b-block-bungalow",
    title: "B Block bungalow in Defence Colony",
    location: "Defence Colony, New Delhi",
    summary:
      "A B Block Defence Colony bungalow opportunity for buyers evaluating address value, redevelopment optionality and long-term South Delhi family use.",
    name: "Bungalow in B Block, Defence Colony",
    short: "Defence Colony",
    line: "Bungalow in B Block",
    about: [
      "A bungalow in B Block, one of the established parts of Defence Colony. You could live in it, rebuild it, or hold it for the family.",
      "It is not advertised elsewhere. We share the plot details directly.",
    ],
    points: [
      "Plot size, title and what stands there today are confirmed before you decide",
      "Rebuilding depends on the permissions for this plot",
    ],
    price: "Price on request",
    status: "Off market",
    category: "Home",
    kind: "delhi",
    photo: photos.defenceColony,
  },
  {
    slug: "panchsheel-park-800-sq-yd-new-build",
    title: "Panchsheel Park new build residence",
    location: "Panchsheel Park, New Delhi",
    summary:
      "An exclusive off-market Panchsheel Park residence combining a large freehold plot, brand new construction, private driveway, exclusive lift and clear title position.",
    name: "New home in Panchsheel Park",
    short: "Panchsheel Park",
    line: "New home on an 800 sq yd plot",
    about: [
      "A newly built four-bedroom home across the basement and ground floor, about 9,000 sq ft in all, on a freehold plot of 800 sq yd.",
      "It has its own driveway and its own lift. It is for outright sale and not advertised elsewhere.",
    ],
    points: [
      "Your lawyer reviews the freehold title before you commit",
      "Photos are shared directly",
    ],
    price: "Price on request",
    status: "For sale",
    category: "Home",
    bedrooms: "4",
    size: "800 sq yd plot, about 9,000 sq ft built",
    kind: "delhi",
    plot: { amount: 800, unit: "sq yd" },
  },
  {
    slug: "golf-links-freehold-plot",
    title: "Golf Links freehold plot",
    location: "Golf Links, New Delhi",
    summary:
      "A scarce Golf Links freehold plot opportunity in one of New Delhi's most tightly held residential addresses, suited to end-users, family offices and long-term private capital.",
    name: "Freehold plot in Golf Links",
    short: "Golf Links",
    line: "375 sq yd freehold plot",
    about: [
      "A regular 375 sq yd plot in Golf Links, where few plots come up for sale. It is freehold and for outright sale.",
      "It suits someone who wants to build a home there, or a family that plans to hold for the long term.",
    ],
    points: [
      "The owner states that the title is clear. Your lawyer should confirm it",
      "Check possession and what the rules allow you to build",
    ],
    price: "Price on request",
    status: "For sale",
    category: "Plot",
    size: "375 sq yd, regular shape",
    kind: "delhi",
    plot: { amount: 375, unit: "sq yd" },
  },
  {
    slug: "janpath-connaught-place-commercial-building",
    title: "Commercial building in Janpath",
    location: "Connaught Place, New Delhi",
    summary:
      "A central Delhi commercial asset for capital seeking scarcity, visibility, tenant depth and institutional location quality.",
    name: "Commercial building in Janpath",
    short: "Janpath",
    line: "Commercial building near Connaught Place",
    about: [
      "A commercial building on a lane off Janpath, beside Connaught Place, where commercial space is scarce.",
      "Details of the tenants and the rent are shared on request.",
    ],
    points: [
      "Read the leases, not only the rent figure",
      "Commercial use, title and the condition of the building all need checking",
    ],
    price: "Price on request",
    status: "Off market",
    category: "Commercial building",
    kind: "delhi",
    photo: photos.janpath,
  },
  {
    slug: "siolim-goa-luxury-villa",
    title: "Luxury 3BHK villa in Siolim",
    location: "Siolim, North Goa",
    summary:
      "A private North Goa villa with pool and garden positioning for lifestyle use, managed rental potential and selective second-home demand.",
    name: "3BHK villa in Siolim, Goa",
    short: "Siolim, Goa",
    line: "Three bedrooms, pool and garden",
    about: [
      "A three-bedroom villa in Siolim, North Goa, with a private pool and garden. It could be a second home, a managed rental, or both.",
    ],
    points: [
      "Title and building permissions need review",
      "Ask what the rental income would be after staff, upkeep and management",
    ],
    price: "₹6.5 crore",
    status: "Ask us if it is still available",
    category: "Villa",
    bedrooms: "3",
    bathrooms: "4",
    size: "2,181 sq ft",
    kind: "goa",
    photo: photos.goa,
  },
  {
    slug: "anjuna-goa-3bhk-villa",
    title: "3BHK villa in Anjuna",
    location: "Anjuna, Goa",
    summary:
      "A compact villa close to the Anjuna lifestyle circuit, suited to buyers reviewing usable second homes with rental-oriented demand.",
    name: "3BHK villa in Anjuna, Goa",
    short: "Anjuna, Goa",
    line: "Three bedrooms, close to the village",
    about: [
      "A compact three-bedroom villa near the cafes and beaches of Anjuna. It suits a second home that can be rented when you are away.",
    ],
    points: [
      "Work out the running costs before you count on rent",
      "Title and building permissions need review",
    ],
    price: "₹3.25 crore",
    status: "Ask us if it is still available",
    category: "Villa",
    bedrooms: "3",
    bathrooms: "3",
    size: "1,722 sq ft",
    kind: "goa",
    photo: photos.goa,
  },
  {
    slug: "jor-bagh-villa",
    title: "Villa in Jor Bagh",
    location: "Jor Bagh, New Delhi",
    summary:
      "A rare villa opportunity in one of Delhi's most prestigious low-density addresses, suitable for privacy-led family capital.",
    name: "Villa in Jor Bagh",
    short: "Jor Bagh",
    line: "Villa in central Delhi",
    about: [
      "A villa in Jor Bagh, a small and quiet colony in central Delhi where few homes are sold in the open.",
      "The plot, the floor plans and the papers are shared directly.",
    ],
    points: [
      "Confirm the title and whether the land is freehold or leasehold",
      "Compare the price with the land, not only the house",
    ],
    price: "₹70 crore",
    status: "For sale",
    category: "Home",
    kind: "delhi",
    photo: photos.jorBagh,
  },
  {
    slug: "sunder-nagar-villa",
    title: "Villa in Sunder Nagar",
    location: "Sunder Nagar, New Delhi",
    summary:
      "A green, central Delhi villa address with heritage character, strong neighbourhood identity and limited available supply.",
    name: "Villa in Sunder Nagar",
    short: "Sunder Nagar",
    line: "Sold",
    about: [
      "This villa has been sold. Sunder Nagar is a green, low-rise colony in central Delhi, and few homes there change hands.",
      "If you are looking here, tell us. We can look for something similar.",
    ],
    points: [],
    price: "Sold",
    status: "Sold",
    category: "Home",
    kind: "delhi",
    photo: photos.sunderNagar,
  },
  {
    slug: "delhi-alwar-road-land-parcel",
    title: "43 acre land parcel along Delhi Alwar Road",
    location: "Near Sohna Road, NCR Corridor",
    summary:
      "A large contiguous land parcel with highway-led visibility, suited to commercial, mixed-use or strategic land aggregation review.",
    name: "43 acres on Delhi Alwar Road",
    short: "Delhi Alwar Road",
    line: "43 acres near Sohna Road",
    about: [
      "43 acres in one piece along Delhi Alwar Road, near Sohna Road. It can be seen from the highway.",
      "The size could suit commercial or mixed use, or a buyer putting together a larger holding.",
    ],
    points: [
      "Check what the land may be used for today",
      "Check the approach road and its legal access",
    ],
    price: "Price on request",
    status: "Ask us if it is still available",
    category: "Land",
    size: "43 acres, in one piece",
    kind: "land",
    plot: { amount: 43, unit: "acres" },
  },
  {
    slug: "haridwar-dehradun-expressway-land",
    title: "125 bigha land on Haridwar Dehradun Expressway",
    location: "Haridwar Dehradun Expressway",
    summary:
      "A highway-linked land mandate with potential for residential, institutional, logistics, hospitality or mixed-use planning review.",
    name: "125 bigha on the Haridwar Dehradun Expressway",
    short: "Haridwar Dehradun Expressway",
    line: "125 bigha on the expressway",
    about: [
      "125 bigha of land on the expressway between Haridwar and Dehradun. A plot this large could suit homes, an institution, warehousing or a hotel, subject to approvals.",
      "A bigha is not the same size everywhere. We confirm the area in acres from the revenue records.",
    ],
    points: [
      "Title, permitted use and planning need review",
      "Check exactly how the plot is reached from the expressway",
    ],
    price: "Price on request",
    status: "For sale",
    category: "Land",
    size: "125 bigha",
    kind: "land",
  },
  {
    slug: "neemrana-rajasthan-land",
    title: "24 acre land in Neemrana",
    location: "Neemrana, Rajasthan",
    summary:
      "A land opportunity in the Neemrana belt for investors studying industrial, warehousing and highway-linked development potential.",
    name: "24 acres in Neemrana",
    short: "Neemrana",
    line: "24 acres in the industrial belt",
    about: [
      "24 acres in the Neemrana industrial belt, near the highway and the factories that employ people here.",
      "It is worth a look if you need land for industry or warehousing, or want to hold land that such a buyer may need later.",
    ],
    points: [
      "Confirm the permitted use and how it can be changed",
      "Check the frontage and the road width for heavy vehicles",
    ],
    price: "₹60 crore",
    status: "For sale",
    category: "Land",
    size: "24 acres",
    kind: "land",
    plot: { amount: 24, unit: "acres" },
  },
  {
    slug: "jaipur-rajasthan-67-acre-land",
    title: "67 acre land in Jaipur",
    location: "Jaipur, Rajasthan",
    summary:
      "A large land parcel in Jaipur's growth corridor for plotted, institutional or mixed-use development review.",
    name: "67 acres in Jaipur",
    short: "Jaipur",
    line: "67 acres in one piece",
    about: [
      "67 acres in one piece in Jaipur. It could be planned as plots, an institution or mixed use, subject to approvals.",
    ],
    points: [
      "Check the exact location against the city's master plan",
      "Check which roads and services are there now, and which are only planned",
    ],
    price: "₹100 crore",
    status: "For sale",
    category: "Land",
    size: "67 acres, in one piece",
    kind: "land",
    plot: { amount: 67, unit: "acres" },
  },
  {
    slug: "madhapur-hyderabad-plot",
    title: "600 sq yd plot in Madhapur",
    location: "HITEC City, Hyderabad",
    summary:
      "A road-facing plot in an established Hyderabad commercial corridor for buyers evaluating development or joint venture potential.",
    name: "600 sq yd plot in Madhapur, Hyderabad",
    short: "Madhapur, Hyderabad",
    line: "600 sq yd facing the road",
    about: [
      "A 600 sq yd plot facing the road in Madhapur, beside HITEC City in Hyderabad.",
      "You could build on it yourself or develop it jointly with the owner.",
    ],
    points: [
      "Check the title and what may be built on a plot this size",
    ],
    price: "Price on request",
    status: "For sale",
    category: "Plot",
    size: "600 sq yd (5,400 sq ft)",
    kind: "land",
    plot: { amount: 600, unit: "sq yd" },
  },
  {
    slug: "dubai-marina-duplex-apartment",
    title: "4BHK duplex apartment in Dubai Marina",
    location: "Dubai Marina, UAE",
    summary:
      "A Dubai Marina apartment opportunity for buyers reviewing global lifestyle property, rental depth and UAE market access.",
    name: "4BHK duplex in Dubai Marina",
    short: "Dubai Marina",
    line: "Four-bedroom duplex apartment",
    about: [
      "A four-bedroom apartment over two floors in Dubai Marina, an established district on the water.",
    ],
    points: [
      "Ask for the yearly service charge before you compare rents",
      "Check the condition of the apartment and of the building",
    ],
    price: "Price on request",
    status: "For sale",
    category: "Apartment",
    bedrooms: "4",
    kind: "dubai",
    photo: photos.dubai,
  },
];

/** What to look into, by kind of property. Shown on every property page. */
export const beforeYouBuy: Record<Kind | "commercial", string> = {
  land: "With land, the exact location decides everything. Before you talk seriously about price, check the title, the mutation, the road and frontage, the permitted use and how it can be changed, any local disputes, and who might buy it from you later.",
  delhi:
    "In Delhi, the address, the plot and your share of the land hold their value longer than the finish. Look at the title, the parking, the floor plan, the age of the building and how easily it would sell again.",
  goa: "A villa in Goa has to be run, not only owned. Check the title, the permissions, the road, water and power, who will manage it, how quiet the off season is and what it costs to keep up.",
  dubai:
    "In Dubai, look past the price and the view. Check the service charge, how the building is run, who rents there, how you will pay, the currency risk and how easily it would sell again.",
  commercial:
    "With a commercial building, look at who the tenants are, what their leases say, the risk of empty floors, the repairs due, the title, the permitted use and who would buy it after you.",
};

export function getInvestorListing(slug: string) {
  return investorListings.find((listing) => listing.slug === slug);
}

export function listingsFor(slugs: string[]) {
  return slugs.map((slug) => {
    const listing = getInvestorListing(slug);
    if (!listing) throw new Error(`Unknown property: ${slug}`);
    return listing;
  });
}

export function listingHref(listing: InvestorListing) {
  return `/opportunities/${listing.slug}`;
}
