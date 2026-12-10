export type Review = {
  id: string;
  quote: string;
  author: string;
  source: "tripadvisor" | "google";
  rating?: number;
  language: "el" | "en";
};
