# 2 · reviews-carousel

## Goal

Replace the Home reviews grid with a manual carousel that shows one review at a time, in EN and EL, with Prev/Next buttons, Left/Right arrow keys and screen-reader labels like "2 of 5". No library, no layout shift.

## Decisions

| Decision | Rejected alternative | Why |
|---|---|---|
| A carousel, only once there are 5+ real reviews | A carousel over the current 3 | With 3 reviews the grid shows them all at once on desktop; a carousel hides content, so it only pays off with more reviews |
| No carousel library | Embla, Swiper, etc. | The needed behavior (an index, two buttons, two keys) is small; a library would add weight and features we'd switch off |
| `Reviews` stays a Server Component that imports the data and passes the reviews plus only the labels needed to a new `"use client"` `ReviewsCarousel` | Importing `reviews.json` in the client component | Same pattern as `About`: the JSON isn't bundled into client JS, only the props are serialized |
| `ReviewsCarousel` renders the whole `<section>`, including the `<h2>` | Keeping the section in `Reviews` | The section's `aria-labelledby` and the slides' ids come from `useId` in one component, and all of it can be tested in one place |
| All slides sit in the same CSS grid cell; non-current slides get `invisible` **and** `aria-hidden="true"` | Removing non-current slides (`hidden` or conditional rendering) | The carousel is always as tall as the tallest review, so changing slides never moves the content below, and the server HTML and the hydrated page match (no CLS). `aria-hidden` repeats what `invisible` does for screen readers, but jsdom doesn't load Tailwind CSS, so it's what lets the tests see which slide is current |
| Without JS, review 1 shows and the buttons do nothing | A plain list until hydration | Switching from a list to a carousel after hydration would shift the layout |
| One slide at every width; Next/Prev wrap around; buttons are never disabled | A 3-up desktop view; stopping at the ends | Much less logic; wrapping is the usual choice for a manual carousel |
| The arrow-key handler is on the Prev and Next buttons | One handler on the wrapper `<div>`/`<section>` | jsx-a11y (`no-static-element-interactions`, `no-noninteractive-element-interactions`) rejects key handlers on non-interactive elements; on the buttons, arrows work exactly when focus is on a control, with no extra tab stop |
| W3C ARIA Authoring Practices carousel pattern: `<section aria-roledescription="carousel" aria-labelledby>`; `<button>`s with `aria-controls`; slides container with `aria-live="polite"`; each slide `role="group" aria-roledescription="slide" aria-label="2 of 5"` | Custom roles; no live region | The standard pattern screen-reader users know; `polite` is allowed because the carousel never moves on its own |
| Slide label from a dictionary template, `"{current} of {total}"` / `"{current} από {total}"`, filled by `formatSlideLabel` in `lib/` | `"2/5"` | Read aloud, "2/5" isn't universal: a Greek voice can read it as a date ("2 Μαΐου") and English voices vary ("two fifths", "February fifth") |
| | A separate `"of"` key glued in code | Locks in English word order; translators can't reorder the words |
| `@testing-library/user-event` added here | `fireEvent` | `user-event` simulates real key presses and clicks (focus, keydown, keyup, click) the way a user does them |

## Out of scope

- Touch swipe, dots, autoplay, a visible "2 / 5" counter, several slides at once.
- Handling 0 or 1 reviews inside the carousel (`Reviews` already returns `null` for 0; the data has 5+).
- Translating review text: each review keeps its original language, marked with `lang`.
- Motion on the buttons (spec 3).

## Acceptance criteria

- [ ] `data/reviews.json` has at least 5 real reviews supplied by Nikos (none written by the agent).
- [ ] `formatSlideLabel("{current} of {total}", 2, 5)` returns `"2 of 5"`; the Greek template returns `"2 από 5"`.
- [ ] `en.json` and `el.json` have `previousReview`, `nextReview` and `slideLabel`; each `slideLabel` contains `{current}` and `{total}`.
- [ ] The carousel is a `section` with `aria-roledescription="carousel"`, labelled by the "Reviews" heading.
- [ ] Only the current slide is exposed: one `group` named "1 of N" (in the page's language) on load.
- [ ] Next goes 1 → 2, Prev goes 1 → N, and Next on N goes to 1.
- [ ] With focus on Prev or Next, ArrowRight and ArrowLeft do the same.
- [ ] The buttons are named "Previous review" / "Next review" (and in Greek), and `aria-controls` points to the slides container, which has `aria-live="polite"`.
- [ ] Each slide keeps `lang={review.language}`.
- [ ] Manual: changing slides doesn't move the content below; with JS disabled, review 1 shows.
- [ ] Manual: VoiceOver reads "2 of 5" on `/en` and "2 από 5" on `/el`.
- [ ] Manual: Lighthouse (mobile) on `/en` and `/el` scores 99–100 before and after, with CLS 0; scores pasted into the PR's Evidence section.
- [ ] `pnpm lint`, `format:check`, `tsc --noEmit`, `test` and `build` pass.

## Dependencies

- **Spec 1:** jsdom, Testing Library and the `vitest.config.ts` setup.
- Spec 3 builds on this one (button motion and the section reveal).

## Tasks

One commit per task. Component tests live in `components/reviews-carousel.test.tsx` (jsdom) and use small test-only review fixtures, so behavior tests don't depend on how many real reviews there are.

1. **Add the real reviews.** Before any code, ask Nikos for at least 2 more real reviews (5+ in total; a Greek one or two if available), with the author, source, rating and language as they appear on Google or TripAdvisor. Check each record's shape by hand against `types/review.ts` (the JSON is cast, not validated). No test: data only.
2. **`formatSlideLabel`.**
   *Failing test first:* `lib/format-slide-label.test.ts` (node) checks the English and Greek templates and a two-digit total. Red: the module doesn't exist. Then implement with two `replace` calls.
3. **Dictionary keys.**
   *Failing test first:* in `lib/dictionaries.test.ts`, assert that `slideLabel` in each locale contains `{current}` and `{total}`. Red: the key doesn't exist. Then add `previousReview`, `nextReview` and `slideLabel` to both files; the parity test checks the pair.
4. **Carousel skeleton.**
   *Failing test first:* render `ReviewsCarousel` with fixtures and expect a region with `aria-roledescription="carousel"` named by the heading, and exactly one `group` named "1 of 3". Red: the module doesn't exist. Then: `pnpm add -D @testing-library/user-event` (ask first); create `ReviewsCarousel` with the section, heading, slides container and slides (current one without `aria-hidden`); move the blockquote markup and `reviewSourceLabels` from `reviews.tsx`; make `Reviews` pass the reviews and labels.
5. **Prev and Next buttons.**
   *Failing test first:* click Next and expect the group "2 of 3"; from 1 click Prev and expect "3 of 3"; from 3 click Next and expect "1 of 3"; the buttons have their names and `aria-controls` matching the container's id; the container has `aria-live="polite"`. Red. Then add the index state, the wrap-around arithmetic and the buttons.
6. **Arrow keys.**
   *Failing test first:* focus Next, press ArrowRight and expect "2 of 3"; press ArrowLeft and expect "1 of 3". Red. Then add an `onKeyDown` handler to both buttons.
7. **Stacked layout.** Give the container `grid` and each slide `col-start-1 row-start-1`, plus `invisible` when not current. No unit test (jsdom doesn't run CSS): check by eye that changing slides doesn't move the sections below.
8. **Verify** (no commit): keyboard only, VoiceOver in EN and EL, JS off, and Lighthouse on `/en` and `/el` before/after, with the scores in the PR description.
