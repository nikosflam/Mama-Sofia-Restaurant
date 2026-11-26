

export type Dish = {
    name: LocalizedText;
    description: LocalizedText;
    id: string;
    price: number;
    category:"dish" | "drink";
    featured?: boolean;
    allergens: string[]; //TODO: consider using a more structured type for allergens, e.g. an enum or a union of string literals
    photo?: string;
    };

export type LocalizedText = {
    en: string;
    el: string;
};
