import { describe, expect, it } from "vitest";
import type { Dish } from "@/types/menu";
import { dishPhotos } from "./dish-photos";
import menu from "./menu.json";

describe("dishPhotos", () => {
  it("has a photo for exactly the featured dishes", () => {
    const featuredIds = (menu as Dish[])
      .filter((dish) => dish.featured)
      .map((dish) => dish.id)
      .sort();
    expect(Object.keys(dishPhotos).sort()).toEqual(featuredIds);
  });
});
