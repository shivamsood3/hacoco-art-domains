export type Mandate = {
  title: string;
  status?: string;
  place: string;
  state?: string;
  role: "Sale" | "Acquisition";
  relatedService: string;
};

export const mandates: Mandate[] = [
  { title: "135-key hotel", status: "Past mandate", place: "Rajasthan", role: "Sale", relatedService: "hotel-sales" },
  { title: "Land", place: "Mussoorie", state: "Uttarakhand", role: "Acquisition", relatedService: "hotel-development" },
  { title: "Hotel", place: "Wayanad", state: "Kerala", role: "Sale", relatedService: "hotel-sales" },
  { title: "Hotel", place: "Coorg", state: "Karnataka", role: "Sale", relatedService: "hotel-sales" },
];
