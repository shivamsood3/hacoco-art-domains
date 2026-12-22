export type Mandate = {
  title: string;
  status?: string;
  place: string;
  role: "Sale" | "Acquisition";
  relatedService: string;
};

export const mandates: Mandate[] = [
  { title: "135-key hotel", status: "Past mandate", place: "Rajasthan", role: "Sale", relatedService: "hotel-sales" },
  { title: "Land", place: "Mussoorie, Uttarakhand", role: "Acquisition", relatedService: "hotel-development" },
  { title: "Hotel", place: "Wayanad, Kerala", role: "Sale", relatedService: "hotel-sales" },
  { title: "Hotel", place: "Coorg, Karnataka", role: "Sale", relatedService: "hotel-sales" },
];
