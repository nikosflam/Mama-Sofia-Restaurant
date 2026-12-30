export type Dietary = "vegetarian" | "vegan";

export type Dish = {
  name: LocalizedText;
  description: LocalizedText;
  id: string;
  price: number;
  maxPrice?: number;
  volume?: string;
  large?: { volume: string; price: number };
  category:
    | "dish"
    | "drink"
    | "draft"
    | "bottle"
    | "flight"
    | "appetizer"
    | "burger"
    | "pizza"
    | "salad"
    | "kids"
    | "sweet"
    | "wine";
  featured?: boolean;
  dietary?: Dietary[];
  allergens: string[]; //TODO: consider using a more structured type for allergens, e.g. an enum or a union of string literals
};

export type LocalizedText = {
  en: string;
  el: string;
};
