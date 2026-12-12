// @vitest-environment jsdom
import { fireEvent, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import BeerCursor from "./beer-cursor";

function stubMedia(matching: string[]) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: matching.includes(query),
  }));
}

describe("BeerCursor", () => {
  it("renders nothing with the default stub (no fine pointer)", () => {
    const { container } = render(<BeerCursor />);

    expect(container.innerHTML).toBe("");
  });

  it("renders nothing under reduced motion, even with a fine pointer", () => {
    stubMedia(["(pointer: fine)", "(prefers-reduced-motion: reduce)"]);

    const { container } = render(<BeerCursor />);

    expect(container.innerHTML).toBe("");
  });
});

describe("BeerCursor with a mouse", () => {
  beforeEach(() => {
    stubMedia(["(pointer: fine)"]);
    vi.useFakeTimers({
      toFake: ["requestAnimationFrame", "cancelAnimationFrame"],
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  function renderBeer() {
    const view = render(<BeerCursor />);
    const root = view.container.firstElementChild as HTMLElement;
    return { ...view, root };
  }

  function move(x: number, y: number, pointerType = "mouse") {
    fireEvent(
      window,
      new PointerEvent("pointermove", { clientX: x, clientY: y, pointerType }),
    );
  }

  it("is decoration only: hidden from screen readers and from clicks", () => {
    const { root } = renderBeer();

    expect(root.getAttribute("aria-hidden")).toBe("true");
    expect(root.classList).toContain("pointer-events-none");
    expect(root.querySelector("img")?.getAttribute("alt")).toBe("");
  });

  it("snaps beside the pointer on the first move and shows itself", () => {
    const { root } = renderBeer();

    expect(root.hasAttribute("data-visible")).toBe(false);
    move(0, 0);

    expect(root.hasAttribute("data-visible")).toBe(true);
    expect(root.style.transform).toBe("translate3d(16px, 16px, 0px)");
  });

  it("trails 20% of the distance per frame, then stops scheduling frames", () => {
    const { root } = renderBeer();
    move(0, 0);
    move(100, 0);

    vi.advanceTimersToNextFrame();
    expect(root.style.transform).toBe("translate3d(36px, 16px, 0px)");

    vi.runAllTimers();
    expect(root.style.transform).toBe("translate3d(116px, 16px, 0px)");
    expect(vi.getTimerCount()).toBe(0);
  });

  it("ignores touch", () => {
    const { root } = renderBeer();

    move(50, 50, "touch");

    expect(root.hasAttribute("data-visible")).toBe(false);
    expect(root.style.transform).toBe("");
  });

  it("hides when the pointer leaves the window, and comes back in place", () => {
    const { root } = renderBeer();
    move(0, 0);

    fireEvent(document, new PointerEvent("pointerout"));
    expect(root.hasAttribute("data-visible")).toBe(false);

    move(200, 100);
    expect(root.hasAttribute("data-visible")).toBe(true);
    expect(root.style.transform).toBe("translate3d(216px, 116px, 0px)");
  });

  it("stays visible when the pointer only moves between elements", () => {
    const { root } = renderBeer();
    move(0, 0);

    fireEvent(
      document,
      new PointerEvent("pointerout", { relatedTarget: document.body }),
    );

    expect(root.hasAttribute("data-visible")).toBe(true);
  });

  it("removes its listeners and cancels the pending frame on unmount", () => {
    const removeFromWindow = vi.spyOn(window, "removeEventListener");
    const removeFromDocument = vi.spyOn(document, "removeEventListener");
    const cancel = vi.spyOn(window, "cancelAnimationFrame");
    const { unmount } = renderBeer();
    move(0, 0);
    move(100, 0);

    unmount();

    expect(removeFromWindow).toHaveBeenCalledWith(
      "pointermove",
      expect.any(Function),
    );
    expect(removeFromDocument).toHaveBeenCalledWith(
      "pointerout",
      expect.any(Function),
    );
    expect(cancel).toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
  });
});
