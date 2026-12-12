# 19 · shared-test-mocks

## Goal

Stub `matchMedia` and `IntersectionObserver` once, in `vitest.setup.ts`, instead of in each test file that renders a component using them. Today the Home and About page tests each carry the same two stubs, and the next PRs (open-now, scrolling menu, beer cursor) would add more copies. No production code changes.

## Decisions

| Decision | Rejected alternative | Why |
|---|---|---|
| Stubs live in a `beforeEach` in `vitest.setup.ts`, using `vi.stubGlobal` | Setting `globalThis.matchMedia = …` once at module level | `components/reveal.test.tsx` calls `vi.unstubAllGlobals()` in `afterEach`. A module-level stub would be removed after that file's first test and never come back. A `beforeEach` re-applies it before every test in every file |
| Default `matchMedia` returns `{ matches: false, addEventListener, removeEventListener }` for every query (the shape the page tests use today) | Matching some queries by default | `false` means "no reduced motion, no fine pointer, not desktop": the plain path. A test that needs a query to match stubs its own `matchMedia`; its `beforeEach` runs after the setup file's, so it wins |
| Default `IntersectionObserver` is a no-op class with `observe` and `disconnect` (today's `NoopIntersectionObserver`) | A recording fake in the setup file | Only `reveal.test.tsx` needs to fire intersections, and it keeps its own `FakeIntersectionObserver`. Methods are added when a component starts calling them, not before |
| Stub in every environment, node included | Guarding with `typeof window` | `vi.stubGlobal` only sets a property on `globalThis`, which is harmless in node, and a guard would be an extra branch to explain |
| Remove the stubs from `app/[locale]/page.test.tsx` and `app/[locale]/about/page.test.tsx`; leave `reveal.test.tsx` as it is | Also rewriting `reveal.test.tsx` | Its fake records `observe` calls and fires entries, which no shared default should do. Overriding the default is exactly the pattern we want |

## Out of scope

- Any production code change.
- A recording `IntersectionObserver` fake for the scrolling menu (that PR adds what it needs).

## Acceptance criteria

- [ ] `vitest.setup.ts` stubs `matchMedia` and `IntersectionObserver` in a `beforeEach`, with a comment saying why it's `beforeEach` (the `unstubAllGlobals` in `reveal.test.tsx`).
- [ ] `app/[locale]/page.test.tsx` and `app/[locale]/about/page.test.tsx` contain no `stubGlobal`, `matchMedia` or `IntersectionObserver`.
- [ ] `grep -rn "NoopIntersectionObserver" app components` finds nothing.
- [ ] `components/reveal.test.tsx` is unchanged and green, including its reduced-motion tests.
- [ ] `pnpm lint`, `format:check`, `tsc --noEmit`, `test` and `build` pass.

## Dependencies

None.

## Tasks

One commit per task.

1. **Global stubs replace the local ones.**
   *Failing test first:* delete the `NoopIntersectionObserver` class and the `beforeEach` stubs from `app/[locale]/page.test.tsx`. **Red:** Reveal throws (`window.matchMedia is not a function`). Then add the `beforeEach` with both stubs to `vitest.setup.ts`. **Green.** Then delete the same stubs from `app/[locale]/about/page.test.tsx` (stays green), and run `pnpm test` to confirm `reveal.test.tsx` still passes.
   *Watch out:* setup-file hooks run before a test file's own hooks. That order is what lets `reveal.test.tsx` replace the default with its fake. If the default were stubbed in an `afterEach` or at module level, the override would stop working or leak.
