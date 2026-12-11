# 3 · motion

## Goal

Add subtle motion without a library: a hover lift and press effect on buttons, and a one-time fade-up reveal of Home sections as they scroll into view. Keep Lighthouse at 99–100 with no CLS, respect `prefers-reduced-motion`, and keep all content visible without JS.

## Decisions

| Decision | Rejected alternative | Why |
|---|---|---|
| Reveal uses one IntersectionObserver hook, `useReveal`, inside a `"use client"` `Reveal` wrapper | CSS scroll-driven animations (`animation-timeline: view()`) | Firefox only enabled them by default in v159 (Oct 2026), and jsdom can't run CSS, so the CSS version would have no real tests. It stays the documented alternative: zero JS and no client component |
| `useReveal` lives in `components/reveal.tsx` and isn't exported | A separate `lib/use-reveal.ts` | It has one user; tests go through `Reveal`, which is the behavior that matters |
| Server Components are passed into `Reveal` as `children` | Turning the sections into client components | `children` keeps the sections' own content server-rendered; only the small wrapper ships JS |
| The server HTML has no hidden state; after mount, the hook hides only sections **below the viewport**, then reveals each once when it intersects | Hiding everything in CSS until JS reveals it | Without JS, nothing is hidden. Sections already on screen are never hidden, so nothing flashes |
| The hidden state is a `data-reveal="hidden"` attribute, styled with Tailwind `data-[reveal=hidden]:` variants | Toggling class names | An attribute is easy to assert in tests and describes state, not styling |
| Effect: `opacity-0` + `translate-y-4` → visible, `duration-500 ease-out`, once (the observer disconnects after the reveal) | Repeating on every scroll; animating `margin` or `top` | `opacity` and `translate` don't trigger layout, so they don't count toward CLS; one time is enough |
| Under `prefers-reduced-motion: reduce`, nothing is ever hidden and no observer is created | A fade-only version for reduced motion | Simplest and safest: the content is just there |
| Buttons use the `motion-safe:` variant (`motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95`) plus `transition` | `hover:… active:… motion-reduce:transform-none` (as proposed during the grilling) | **Bug in the original proposal:** Tailwind v4's `translate-*` and `scale-*` set the separate CSS `translate` and `scale` properties, so `transform: none` doesn't undo them. `motion-safe:` only applies the motion when the user hasn't asked for less, so there's nothing to undo |
| Inline utility classes on each button | A shared `@utility` class | Matches how the project styles everything today; about 7 call sites |
| A source-scan test makes sure every hover/active `translate`/`scale` class is behind `motion-safe:` | Trusting review | Same approach as the existing `image-quality.test.ts`: a rule that fails CI instead of relying on memory |

## Out of scope

- Reveal on pages other than Home; the hero, header, footer and social links strip are never wrapped.
- Reacting to a reduced-motion setting changed after page load.
- A staggered reveal of items inside a section.
- Any animation of the hero or the LCP image.

## Acceptance criteria

- [ ] `renderToString(<Reveal>…</Reveal>)` contains the children and no `data-reveal` attribute (visible without JS).
- [ ] A section below the viewport at mount gets `data-reveal="hidden"`, and loses it when the observer reports it intersecting; the observer then disconnects.
- [ ] A section in the viewport at mount is never hidden.
- [ ] With reduced motion, nothing is hidden and no IntersectionObserver is created.
- [ ] MenuPreview, About, Reviews, VisitUs and Events on Home are wrapped in `Reveal`; the hero is not.
- [ ] The hero CTA, menu preview CTA, About brother buttons, contact submit and carousel Prev/Next have the `motion-safe:` hover lift and press effect.
- [ ] The source-scan test passes, and fails if a `hover:`/`active:` `translate`/`scale` class is added without `motion-safe:`.
- [ ] Manual: with JS disabled, every Home section is visible.
- [ ] Manual: with reduced motion emulated in DevTools, nothing fades and buttons don't move.
- [ ] Manual: Lighthouse (mobile) on `/en` and `/el` scores 99–100 before and after, with CLS 0; scores pasted into the PR's Evidence section.
- [ ] `pnpm lint`, `format:check`, `tsc --noEmit`, `test` and `build` pass.

## Dependencies

- **Spec 1:** jsdom and Testing Library.
- **Spec 2:** the carousel's Prev/Next buttons, which get the button motion, and the reviews section to wrap.

## Tasks

One commit per task. Tests for `Reveal` live in `components/reveal.test.tsx` (jsdom). jsdom has neither `IntersectionObserver` nor `matchMedia`, so the test file provides fakes: a fake observer that records `observe`/`disconnect` and lets the test trigger "intersecting", and a `matchMedia` stub that controls reduced motion. Position comes from stubbing `getBoundingClientRect`, since jsdom does no layout.

1. **`Reveal` renders its children, visible without JS.**
   *Failing test first:* `renderToString(<Reveal><p>hi</p></Reveal>)` contains `hi` and no `data-reveal`. Red: the module doesn't exist. Then add a `Reveal` that renders `<div>{children}</div>`.
2. **Hide sections below the viewport after mount.**
   *Failing test first:* with `getBoundingClientRect().top` greater than `window.innerHeight`, after `render` the wrapper has `data-reveal="hidden"` and the fake observer is observing it. Red. Then add `useReveal` with `useEffect`, the position check and `observe`.
3. **Reveal once on intersect.**
   *Failing test first:* trigger "intersecting" on the fake observer, then expect no `data-reveal` and `disconnect` called. Red. Then handle the entry and disconnect.
4. **Leave sections in the viewport alone.**
   *Failing test first:* with `top` less than `innerHeight`, expect no `data-reveal` and no observer. Red if step 2 hid everything; otherwise it's a guard test (say so in the commit).
5. **Respect reduced motion.**
   *Failing test first:* with the `matchMedia` stub matching `(prefers-reduced-motion: reduce)` and the section below the fold, expect no `data-reveal` and no observer. Red. Then return early in `useReveal`.
6. **Reveal styles.** Add `transition-[opacity,translate] duration-500 ease-out data-[reveal=hidden]:opacity-0 data-[reveal=hidden]:translate-y-4` to the wrapper. No unit test (jsdom doesn't run CSS): check it by eye in the browser.
   *Watch out:* `transition-transform` would not animate Tailwind v4's `translate-y-*`, which sets the `translate` property, not `transform`.
7. **Wrap the Home sections.** In `app/[locale]/page.tsx`, wrap MenuPreview, About, Reviews, VisitUs and Events in `<Reveal>`. No unit test (an async Server Component page is awkward to render in tests): check by eye, plus the JS-off check.
8. **Guard test for button motion.**
   *Failing test first:* a node test scanning `.tsx` under `app/` and `components/` (same file-walking approach as `image-quality.test.ts`) that fails on any `hover:` or `active:` `translate`/`scale` class without a `motion-safe:` prefix. It passes on day one, because no such classes exist yet; prove it can fail by adding `hover:scale-105` to one button, seeing red, and reverting.
9. **Button hover and press.** Add `transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95` to the 7 button-styled elements (replacing `transition-colors` on the About buttons, since `transition` includes colors). The step 8 test stays green.
10. **Verify** (no commit): JS-off check, reduced-motion emulation, and Lighthouse on `/en` and `/el` before/after, with the scores in the PR description.
