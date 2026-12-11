// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { getDictionary } from "@/lib/dictionaries";
import Footer from "./footer";

describe("Footer", () => {
  it("links About to the About page", async () => {
    const dict = await getDictionary("en");

    render(<Footer locale="en" dictionary={dict} />);

    const link = screen.getByRole("link", { name: dict.about });
    expect(link.getAttribute("href")).toBe("/en/about");
  });
});
