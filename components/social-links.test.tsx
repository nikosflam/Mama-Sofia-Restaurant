// @vitest-environment jsdom
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import SocialLinks from "./social-links";

describe("SocialLinks", () => {
  it("gives each item its index as --i, for the reveal stagger delay", () => {
    const { container } = render(<SocialLinks opensInNewTabLabel="new tab" />);

    const items = Array.from(container.querySelectorAll("li"));

    expect(items.map((li) => li.style.getPropertyValue("--i"))).toEqual([
      "0",
      "1",
      "2",
    ]);
  });
});
