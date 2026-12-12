import { describe, expect, it } from "vitest";
import { site } from "./site";

describe("site.googleReviewUrl", () => {
  it("opens Google's write-a-review form for a place", () => {
    const url = new URL(site.googleReviewUrl);

    expect(url.host).toBe("search.google.com");
    expect(url.pathname).toBe("/local/writereview");
    expect(url.searchParams.get("placeid")).toBeTruthy();
  });
});
