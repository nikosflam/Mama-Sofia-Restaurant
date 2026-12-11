// @vitest-environment jsdom
import { act, render } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Reveal from "./reveal";

// jsdom has no IntersectionObserver: this fake records what the component
// asks of it.
class FakeIntersectionObserver {
  static instances: FakeIntersectionObserver[] = [];
  observed: Element[] = [];
  disconnected = false;

  constructor(private callback: IntersectionObserverCallback) {
    FakeIntersectionObserver.instances.push(this);
  }

  observe(element: Element) {
    this.observed.push(element);
  }

  disconnect() {
    this.disconnected = true;
  }

  // Lets a test say "the browser reports this element is on screen now".
  trigger(isIntersecting: boolean) {
    const entries = this.observed.map((target) => ({ isIntersecting, target }));
    this.callback(
      entries as IntersectionObserverEntry[],
      this as unknown as IntersectionObserver,
    );
  }
}

// jsdom does no layout, so every element reports top 0. A test sets the top it
// needs; "below the viewport" means a top greater than window.innerHeight.
function setTop(top: number) {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
    top,
  } as DOMRect);
}

// jsdom has no matchMedia either. Only the reduced-motion query can match.
function setReducedMotion(reduced: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: reduced && query === "(prefers-reduced-motion: reduce)",
  }));
}

function renderReveal(stagger = false) {
  const { container } = render(
    <Reveal stagger={stagger}>
      <p>hi</p>
    </Reveal>,
  );
  return container.firstElementChild;
}

beforeEach(() => {
  FakeIntersectionObserver.instances = [];
  vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);
  setReducedMotion(false);
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("Reveal", () => {
  it("renders its children with nothing hidden in the server HTML", () => {
    const html = renderToString(
      <Reveal>
        <p>hi</p>
      </Reveal>,
    );

    expect(html).toContain("hi");
    expect(html).not.toContain("data-reveal");
  });

  it.each([false, true])(
    "hides a section below the viewport after mount and observes it (stagger: %s)",
    (stagger) => {
      setTop(window.innerHeight + 100);

      const wrapper = renderReveal(stagger);

      expect(wrapper?.getAttribute("data-reveal")).toBe("hidden");
      expect(FakeIntersectionObserver.instances[0]?.observed).toEqual([
        wrapper,
      ]);
    },
  );

  it.each([false, true])(
    "reveals once when the section intersects, then stops observing (stagger: %s)",
    (stagger) => {
      setTop(window.innerHeight + 100);
      const wrapper = renderReveal(stagger);
      const observer = FakeIntersectionObserver.instances[0];

      act(() => observer?.trigger(true));

      expect(wrapper?.hasAttribute("data-reveal")).toBe(false);
      expect(observer?.disconnected).toBe(true);
    },
  );

  it("with stagger, the wrapper joins the reveal group instead of hiding itself", () => {
    const wrapper = renderReveal(true);

    expect(wrapper?.className).toContain("group/reveal");
    expect(wrapper?.className).not.toContain("data-[reveal=hidden]:opacity-0");
  });

  it("without stagger, the wrapper hides itself and is no group", () => {
    const wrapper = renderReveal();

    expect(wrapper?.className).toContain("data-[reveal=hidden]:opacity-0");
    expect(wrapper?.className).not.toContain("group/reveal");
  });

  it("renders children with nothing hidden in the server HTML when staggered", () => {
    const html = renderToString(
      <Reveal stagger>
        <p>hi</p>
      </Reveal>,
    );

    expect(html).toContain("hi");
    expect(html).not.toContain("data-reveal");
  });

  it("never hides a section already in the viewport", () => {
    setTop(window.innerHeight - 100);

    const wrapper = renderReveal();

    expect(wrapper?.hasAttribute("data-reveal")).toBe(false);
    expect(FakeIntersectionObserver.instances).toHaveLength(0);
  });

  it("hides nothing and creates no observer under reduced motion", () => {
    setReducedMotion(true);
    setTop(window.innerHeight + 100);

    const wrapper = renderReveal();

    expect(wrapper?.hasAttribute("data-reveal")).toBe(false);
    expect(FakeIntersectionObserver.instances).toHaveLength(0);
  });
});
