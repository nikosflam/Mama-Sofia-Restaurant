# 24 · home-parallax-band

## Goal

Add one parallax moment to Home: a full-width band with the taverna terrace photo between Events and Visit Us, as a visual lead-in to "come visit". The photo drifts more slowly than the page while it scrolls past. It's done with CSS scroll-driven animations (`animation-timeline: view()`), shows a still photo where they're unsupported, and stays still under reduced motion. **Ships only if Home stays within the height budget.**

Photo: `src/assets/images/taverna-terrace.jpg` (1600×1068). It's already in the repo and used only on the Contact page.

## Decisions

| Decision | Rejected alternative | Why |
|---|---|---|
| **Gate:** Home `scrollHeight` at 375px and 1280px must be ≤ the baseline from commit `1cd9462` (method in spec 16). Task 0 measures the baseline and current `main`, since no numbers were recorded in PR #50. If the band doesn't fit, stop and raise it: shorten the band or close the PR, with the decision in `INTERVIEW_NOTES.md` | Shipping it anyway; retiring the budget | The rule from specs 16–18 still holds (grilling Q41). A full-width band is exactly the kind of addition it exists for |
| Placed between Events and Visit Us | After the hero; on About | The brief moved it to Home. Before Visit Us, the terrace reads as "this is where you'll sit" |
| `taverna-terrace.jpg` | Dish, beer or brothers photos; `wine-bottles.jpg` | Those are already on Home (menu preview, beer band, Our story). The wine photo advertises wine the menu doesn't serve. The terrace is the only atmosphere photo not yet on Home |
| No text on the band | A heading or quote over the photo | It's a visual pause. No text means no overlay and no contrast to prove |
| Alt in a new `photoAlt.terraceBand` with the same text as `contactHeader` | Reusing `photoAlt.contactHeader`; `alt=""` | One key per use, like `beerBanner`/`beerBand`. A key named "contactHeader" on Home would mislead the next reader. It's a real photo of the place, so it gets alt text |
| New Server Component `components/terrace-band.tsx` | Inline markup in the Home page | Every Home section is its own component |
| Full-bleed `relative overflow-hidden` box with fixed heights `h-56 sm:h-72 lg:h-96`. `next/image` with `fill`, `object-cover`, `sizes="100vw"`, lazy, `placeholder="blur"` | Aspect-ratio box; eager loading | Fixed heights keep the band short and predictable for the height budget, and reserve the space before the file loads (no CLS). It's far below the fold, so lazy |
| The image gets a plain CSS class `.parallax`, defined at the end of `app/globals.css`: `@supports (animation-timeline: view()) { @media (prefers-reduced-motion: no-preference) { .parallax { animation: parallax linear both; animation-timeline: view(); animation-range: cover; scale: 1.15; } } }`, with `@keyframes parallax { from { translate: 0 -6%; } to { translate: 0 6%; } }` outside `@theme` | Tailwind arbitrary properties; a JS scroll listener | The `animation` shorthand **resets** `animation-timeline` to `auto`, so the timeline must come after it. Tailwind sorts generated CSS by its own order, not by class order, which could silently turn this into a 0-second animation. Scroll-driven animations run on the compositor with no JS. `@supports` gives the still fallback, and the media query turns motion off |
| `scale: 1.15` lives inside the rule, not as a class | `scale-115` on the image | The fallback (no support or reduced motion) then shows the photo uncropped and still. 1.15 adds 7.5% of the box height above and below, and the drift is at most 6%, so no edge ever shows. `scale` and `translate` are separate CSS properties, so they don't override each other |
| Keyframes outside `@theme` | Next to `hero-zoom` in `@theme` | Tailwind v4 only emits `@theme` keyframes that an `--animate-*` variable uses. This one is used by a plain class, so it would be dropped |
| Not wrapped in `Reveal` | Wrapping it like the other Home sections | A fade-and-slide on top of a parallax is two motions at once |

## Out of scope

- Any other parallax, on Home or About.
- Text on the band.

## Acceptance criteria

- [ ] **Gate:** Home `scrollHeight` at 375px and 1280px is ≤ the `1cd9462` baseline. Baseline, current `main` and after-band numbers go in the PR's Evidence section.
- [ ] On `/en` and `/el`, the band sits between Events and Visit Us. Its `img` has `alt` = `photoAlt.terraceBand[locale]`, the class `parallax`, a blur placeholder, no `fetchpriority="high"`, and sits in an `overflow-hidden` element.
- [ ] `parallax.test.ts` passes: `.parallax` appears in `app/globals.css` only inside both `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, and in that rule `animation-timeline` comes after `animation`.
- [ ] `motion-classes.test.ts` is still green.
- [ ] Manual: in Chrome the photo drifts while the band crosses the viewport, with no edges showing at 375 and 1440px. With reduced motion emulated it's still and uncropped. In Firefox (if still unsupported) it's still and uncropped.
- [ ] `photoAlt.terraceBand` exists in both dictionaries (parity test green).
- [ ] Manual: Lighthouse mobile and desktop on `/en` and `/el` is 99–100 with CLS 0. Scores go in the PR's Evidence section.
- [ ] `pnpm lint`, `format:check`, `tsc --noEmit`, `test` and `build` pass.

## Dependencies

- **Spec 19:** shared test stubs (Home page test).
- Specs 20 and 21 also change Home. Measure the "after" height on top of whatever has merged.

## Tasks

One commit per task.

0. **Measure** (no commit): the baseline on `1cd9462` and current `main`, at 375×812 and 1280×800, with spec 16's method. If current `main` is already over the baseline, or the headroom is under the band's height (224px at 375, 384px at 1280), stop and raise it before writing code.
1. **The parallax rule is gated and ordered.**
   *Failing test first:* new `parallax.test.ts` at the repo root (node, next to `motion-classes.test.ts`). It reads `app/globals.css`, finds the `@supports (animation-timeline: view())` block by brace matching, the `@media (prefers-reduced-motion: no-preference)` block inside it, and the `.parallax` rule inside that. It asserts `.parallax` occurs nowhere else in the file and that `animation-timeline` comes after `animation:` in the rule. **Red:** no rule. Then add the rule and the keyframes.
   *Watch out:* without the brace matching, a test that only checks "`.parallax` comes after `@supports`" would still pass if someone moved the rule outside the block.
2. **Home shows the band.**
   *Failing test first:* in `app/[locale]/page.test.tsx`, extend the section-order test so the band comes between Events and Visit Us. For `it.each(["en", "el"])`, the band `img` has `alt` = `dict.photoAlt.terraceBand`, the class `parallax`, an `overflow-hidden` parent, and no `fetchpriority`. **Red.** Then add `photoAlt.terraceBand` to both dictionaries, build `TerraceBand`, and render it on Home outside `Reveal`.
3. **Verify and gate** (no commit): Chrome, Firefox and reduced motion at 375 and 1440px, Home heights against the baseline, then Lighthouse. If the gate fails, stop and raise it: don't merge. Add the `INTERVIEW_NOTES.md` and `LEARNING_LOG.md` lines.
