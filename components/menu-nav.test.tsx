// @vitest-environment jsdom
import { act, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import MenuNav from "./menu-nav";

afterEach(() => {
  vi.unstubAllGlobals();
});

const current = (name: string) =>
  screen.getByRole("link", { name }).getAttribute("aria-current");

it("marks the link of the section in view as current and scrolls it into view", () => {
  let notify: IntersectionObserverCallback = () => {};
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: IntersectionObserverCallback) {
        notify = callback;
      }
      observe() {}
      disconnect() {}
    },
  );
  const scrolled: string[] = [];
  Element.prototype.scrollIntoView = function (this: Element) {
    scrolled.push(this.textContent ?? "");
  };
  document.body.insertAdjacentHTML(
    "beforeend",
    '<section id="beers"></section><section id="pizza"></section>',
  );

  render(
    <MenuNav
      label="Menu categories"
      links={[
        { id: "beers", title: "Beers" },
        { id: "pizza", title: "Pizza" },
      ]}
    />,
  );
  expect(current("Beers")).toBe("true");

  act(() =>
    notify(
      [
        {
          isIntersecting: true,
          target: document.getElementById("pizza")!,
        } as unknown as IntersectionObserverEntry,
      ],
      {} as IntersectionObserver,
    ),
  );

  expect(current("Pizza")).toBe("true");
  expect(current("Beers")).toBeNull();
  expect(scrolled.at(-1)).toBe("Pizza");
});
