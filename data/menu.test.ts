import { describe, expect, it } from "vitest";
import en from "@/dictionaries/en.json";
import type { Dish } from "@/types/menu";
import menuData from "./menu.json";

const menu = menuData as Dish[];

describe("menu dietary flags", () => {
  it("marks exactly the confirmed dishes", () => {
    const flagged = Object.fromEntries(
      menu
        .filter((dish) => dish.dietary)
        .map((dish) => [dish.id, dish.dietary]),
    );

    expect(flagged).toEqual({
      "2": ["vegetarian"],
      "16": ["vegan"],
      "19": ["vegetarian"],
      "20": ["vegetarian"],
      "26": ["vegetarian"],
    });
  });

  // The "as Dish[]" cast checks nothing, so a typo would render with no label.
  it("uses only flags the dictionary can label", () => {
    for (const flag of menu.flatMap((dish) => dish.dietary ?? [])) {
      expect(Object.keys(en.dietary)).toContain(flag);
    }
  });

  // Vegan already implies vegetarian: one icon is enough.
  it("never lists both flags on one dish", () => {
    for (const dish of menu) {
      expect(dish.dietary?.length ?? 0).toBeLessThanOrEqual(1);
    }
  });
});
