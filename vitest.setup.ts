import { cleanup } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";

class NoopIntersectionObserver {
  observe() {}
  disconnect() {}
}

// Default browser stubs for every test. jsdom has no IntersectionObserver or
// scrollIntoView, and `matches: false` pins every media query to the plain path
// (e.g. no reduced motion). beforeEach, not module level: reveal.test.tsx calls
// vi.unstubAllGlobals(), which would remove a one-time stub for good. A test
// file's own beforeEach runs after this one, so it can override either stub.
beforeEach(() => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockReturnValue({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }),
  );
  vi.stubGlobal("IntersectionObserver", NoopIntersectionObserver);
  // Node-environment test files have no DOM, so no Element.
  if (typeof Element !== "undefined") {
    Element.prototype.scrollIntoView = vi.fn();
  }
});

// Vitest has no globals here, so Testing Library can't register this itself.
// Without it, the DOM from one test is still there in the next one.
afterEach(cleanup);
