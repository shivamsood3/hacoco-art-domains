/**
 * The Hotel deals section of hacocoadvisory.com.
 *
 * To publish a digest, add it to the top of `digests`. Rules for every deal:
 * - Only public news, with a link to a source that has been read.
 * - Say "agreed" until a sale has completed.
 * - Never include anything Hacoco is working on.
 * - `meaning` is Hacoco's opinion, so a director approves it first.
 */
export const dealsPath = "/hotel-deals";

type Source = { name: string; href: string };

export type Deal = {
  id: string;
  kind: "Sale" | "Management" | "Licence" | "Signing";
  headline: string;
  place: string;
  /** Rooms, as printed on the key tag, for example "86" or "695+". */
  keys: string;
  date: string;
  /** Only when it has been made public. */
  price?: string;
  facts: string[];
  meaning: string;
  sources: Source[];
};

export type Digest = {
  slug: string;
  title: string;
  description: string;
  date: string;
  intro: string;
  deals: Deal[];
  numbers?: { title: string; items: Array<[figure: string, meaning: string]>; note: string; source: Source };
};

export const digests: Digest[] = [
  {
    slug: "december-2026",
    title: "Hotel deals in India: December 2026",
    description:
      "Chalet agrees to buy Six Senses Vana for ₹479 crore, Accor takes on four Jaypee hotels, and new signings in Goa, Vellore, Sangli and three more places.",
    date: "2026-12-27",
    intro:
      "One large sale, one large handover, and a run of signings outside the big cities. Here is what happened in December, and what we think an owner or a buyer should take from it.",
    deals: [
      {
        id: "chalet-six-senses-vana",
        kind: "Sale",
        headline: "Chalet Hotels agrees to buy Six Senses Vana",
        place: "Dehradun",
        keys: "86",
        date: "2026-12-23",
        price: "₹479 crore",
        facts: [
          "Chalet Hotels, part of K Raheja Corp, has signed binding documents to buy the wellness retreat. The price covers 18.1 acres, the buildings and the Vana brand. IHG has managed the retreat since 2022-23.",
          "The sale has not completed. It still depends on conditions, including consents from third parties.",
        ],
        meaning:
          "The price works out at about ₹5.6 crore a key. Do not carry that number to another hotel without care, because it also pays for a large site and a brand with its own following. If you own a resort, the lesson is to have the land, the name and the operator agreement in order before you talk about price.",
        sources: [
          {
            name: "Chalet Hotels filing, BSE",
            href: "https://www.bseindia.com/xml-data/corpfiling/AttachLive/85e346c7-f1ec-4cb1-930a-e73f56e6b99c.pdf",
          },
          {
            name: "Business Standard",
            href: "https://www.business-standard.com/companies/news/chalet-hotels-six-senses-vana-dehradun-wellness-retreat-acquisition-rs-479-crore-126122400592_1.html",
          },
        ],
      },
      {
        id: "accor-adani-jaypee-hotels",
        kind: "Management",
        headline: "Accor takes over four Jaypee hotels for Adani Realty",
        place: "New Delhi, Agra and Mussoorie",
        keys: "695+",
        date: "2026-12-01",
        facts: [
          "Accor will manage Jaypee Vasant Continental and Jaypee Siddharth in New Delhi, Jaypee Palace in Agra and Jaypee Residency Manor in Mussoorie. All four stay open while Accor decides which of its brands each one will carry.",
          "In March, the company law tribunal approved Adani Enterprises' plan to take over Jaiprakash Associates, the Jaypee group company, out of insolvency.",
        ],
        meaning:
          "The owner put an operator in place first and left the brand for later, so the hotels keep trading in the meantime. If you are buying a hotel out of insolvency, speak to operators before you bid. What they would run it as, and what they would ask you to spend, belongs in your price.",
        sources: [
          {
            name: "Hotel Management Network",
            href: "https://www.hotelmanagement-network.com/news/accor-and-adani-realty-sign-management-deal-for-four-indian-hotels/",
          },
          {
            name: "Insolvency Tracker",
            href: "https://insolvencytracker.in/2026/03/19/details-of-adani-groups-rs-15000-cr-resolution-plan-for-jaiprakash-associates/",
          },
        ],
      },
      {
        id: "itc-hotels-epiq-collection",
        kind: "Management",
        headline: "ITC Hotels adds three places to its Epiq Collection",
        place: "Ayodhya, Jim Corbett and Lucknow",
        keys: "452",
        date: "2026-12-19",
        facts: [
          "ITC Hotels has management agreements for 143 keys in Ayodhya, 164 in Jim Corbett and 145 in Lucknow. That takes the brand to 1,052 keys in seven places.",
          "None of the seven is open yet. The first two, in Ahmedabad and Puri, are expected in 2027.",
        ],
        meaning:
          "These hotels have between 118 and 201 keys each. If you have land or a building of that size in a pilgrimage or leisure town, a large operator may be interested. Ask when the brand's first hotels will open, because you would be signing before you can see one trading.",
        sources: [
          {
            name: "Soul of Hospitality",
            href: "https://www.soulofhospitality.com/business/hotel-signings/itc-hotels-scales-up-epiq-collection-with-1-052-keys-across-seven-destinations",
          },
        ],
      },
      {
        id: "crowne-plaza-goa-porvorim",
        kind: "Management",
        headline: "IHG signs the first Crowne Plaza in Goa",
        place: "Porvorim, Goa",
        keys: "156",
        date: "2026-12-16",
        facts: [
          "IHG has signed a management agreement with Aa.Ra. Hotels for a new hotel inside Veera City Centre, a shopping development on the Goa Mumbai highway. It is due to open in early 2030.",
          "IHG's announcement quotes industry figures of about 810 more rooms coming to North and Central Goa over the next four to five years.",
        ],
        meaning:
          "Porvorim is not on the beach. The case rests on events, weddings and business from Panaji as well as holidays. If you own a hotel in North Goa, use the next three years to renovate or sign your own brand, before the new rooms arrive.",
        sources: [
          {
            name: "IHG announcement, Hotel Online",
            href: "https://www.hotel-online.com/news/ihg-hotels-resorts-signs-crowne-plaza-goa-porvorim-marking-the-brands-debut-in-the-state",
          },
        ],
      },
      {
        id: "gateway-vellore",
        kind: "Signing",
        headline: "IHCL signs a Gateway hotel in Vellore",
        place: "Vellore, Tamil Nadu",
        keys: "115",
        date: "2026-12-22",
        facts: [
          "The Taj group's parent will open a newly built Gateway in the city centre, on the Chennai Bengaluru highway. The owner is Ampa Bharathi, which has worked with IHCL before.",
          "IHCL now counts 38 hotels in Tamil Nadu, and 19 of those are still being developed.",
        ],
        meaning:
          "IHCL points to the city's colleges, hospitals and industry, which bring guests through the week. The hotel is also one part of a larger mixed-use project. A developer with a good site in a city like this has something to offer a brand, even without a tourist attraction next door.",
        sources: [
          {
            name: "IHCL announcement, Hotel Online",
            href: "https://www.hotel-online.com/news/ihcl-signs-115-key-gateway-vellore-in-tamil-nadu",
          },
          {
            name: "Hotel Management Network",
            href: "https://www.hotelmanagement-network.com/news/ihcl-signs-115-key-gateway-hotel-in-vellore-tamil-nadu/",
          },
        ],
      },
      {
        id: "keys-lite-sangli",
        kind: "Licence",
        headline: "Lemon Tree signs a small hotel in Sangli",
        place: "Sangli, Maharashtra",
        keys: "42",
        date: "2026-12-22",
        facts: [
          "The hotel will carry the Keys Lite name under a licence, and a Lemon Tree subsidiary will manage it. It will have a café, a gym and banquet space, and it is about 2 km from the railway station.",
          "Lemon Tree counts 34 hotels in Maharashtra, half of them open and half on the way.",
        ],
        meaning:
          "A national brand has signed a hotel with 42 rooms. If you own a small hotel in a trading town, do not assume you are too small for a brand. Compare the fees and the work the brand asks for with the extra business it can realistically bring.",
        sources: [
          { name: "CNBC TV18", href: "https://tradingview.com/news/cnbctv:48f9aed0a094b:0" },
        ],
      },
    ],
    numbers: {
      title: "The first half of 2026 in numbers",
      items: [
        ["$497 million", "spent on hotels in India across 11 deals, up from $167 million a year earlier"],
        ["58%", "of that came through insolvency cases"],
        ["60%", "was spent in smaller cities rather than the big metros"],
      ],
      note: "January to June 2026. JLL expects about $1.1 billion for the full year.",
      source: {
        name: "JLL, reported by Business Standard",
        href: "https://www.business-standard.com/finance/personal-finance/hotel-investments-surge-197-as-tier-ii-iii-cities-grab-60-of-deal-value-126101400713_1.html",
      },
    },
  },
];

export function digestHref(digest: Digest) {
  return `${dealsPath}/${digest.slug}`;
}

export function dayMonth(date: string, withYear = false) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    ...(withYear ? { year: "numeric" } : {}),
    timeZone: "UTC",
  }).format(new Date(date));
}
