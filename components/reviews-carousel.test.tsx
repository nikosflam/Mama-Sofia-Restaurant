// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import type { Review } from "@/types/review";
import ReviewsCarousel from "./reviews-carousel";

// Test-only fixtures, so the tests don't depend on how many real reviews exist.
const reviews: Review[] = [
  {
    id: "a",
    quote: "First quote",
    author: "Ann",
    source: "google",
    rating: 5,
    language: "en",
  },
  {
    id: "b",
    quote: "Δεύτερη κριτική",
    author: "Βασίλης",
    source: "tripadvisor",
    language: "el",
  },
  {
    id: "c",
    quote: "Third quote",
    author: "Cy",
    source: "google",
    rating: 4,
    language: "en",
  },
];

const labels = {
  title: "Reviews",
  previousReview: "Previous review",
  nextReview: "Next review",
  slideLabel: "{current} of {total}",
};

function renderCarousel() {
  return render(<ReviewsCarousel reviews={reviews} labels={labels} />);
}

describe("ReviewsCarousel", () => {
  it("is a carousel region named by the heading, exposing only slide 1", () => {
    renderCarousel();

    const region = screen.getByRole("region", { name: "Reviews" });
    expect(region.getAttribute("aria-roledescription")).toBe("carousel");
    expect(screen.getAllByRole("group")).toHaveLength(1);
    expect(screen.getByRole("group", { name: "1 of 3" })).toBeTruthy();
  });

  it("Next goes 1 → 2 and wraps from the last slide to 1", async () => {
    const user = userEvent.setup();
    renderCarousel();
    const next = screen.getByRole("button", { name: "Next review" });

    await user.click(next);
    expect(screen.getByRole("group", { name: "2 of 3" })).toBeTruthy();

    await user.click(next);
    await user.click(next);
    expect(screen.getByRole("group", { name: "1 of 3" })).toBeTruthy();
  });

  it("Prev wraps from the first slide to the last", async () => {
    const user = userEvent.setup();
    renderCarousel();

    await user.click(screen.getByRole("button", { name: "Previous review" }));
    expect(screen.getByRole("group", { name: "3 of 3" })).toBeTruthy();
  });

  it("exposes one slide at a time, in its own language", async () => {
    const user = userEvent.setup();
    renderCarousel();

    await user.click(screen.getByRole("button", { name: "Next review" }));
    expect(screen.getAllByRole("group")).toHaveLength(1);
    const quote = screen.getByText("Δεύτερη κριτική");
    expect(quote.closest("blockquote")?.getAttribute("lang")).toBe("el");
  });

  it("points both buttons at a polite live region holding the slides", () => {
    renderCarousel();

    const slides = screen.getByRole("group").parentElement;
    expect(slides?.getAttribute("aria-live")).toBe("polite");
    expect(slides?.id).toBeTruthy();
    for (const name of ["Previous review", "Next review"]) {
      const button = screen.getByRole("button", { name });
      expect(button.getAttribute("aria-controls")).toBe(slides?.id);
    }
  });

  it.each(["Previous review", "Next review"])(
    "ArrowRight and ArrowLeft change slides when %s has focus",
    async (name) => {
      const user = userEvent.setup();
      renderCarousel();
      screen.getByRole("button", { name }).focus();

      await user.keyboard("{ArrowRight}");
      expect(screen.getByRole("group", { name: "2 of 3" })).toBeTruthy();

      await user.keyboard("{ArrowLeft}");
      expect(screen.getByRole("group", { name: "1 of 3" })).toBeTruthy();
    },
  );
});
