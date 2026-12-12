# 11 · about-photos

> **Superseded by spec 15** for the parts that didn't ship (family photo, two-column layout, slide-in). The dish cards shipped in 59235f1 and are removed by spec 15.

## Goal

Add the family photo beside the Our story text and the featured-dish cards (photo + name) to the About page's Greek dishes section. Our story slides in from the sides on load, from `md` up. **Waits for the family photo file.**

## Decisions

| Decision | Rejected alternative | Why |
|---|---|---|
| Our story becomes a two-column grid from `md` (photo left, text right); stacked below `md` | Photo above the text at every size | "Photo beside the text" from the brief; on phones there's no room beside |
| Our story **slides in on load** with CSS keyframes (`--animate-slide-in-left` / `--animate-slide-in-right`, 32px, 600ms ease-out), behind `motion-safe:` and only from `md` | Scroll-based `Reveal` with a new `direction` prop | Our story is right under the `h1`, usually on screen at load, and `Reveal` never hides on-screen blocks, so a scroll slide would almost never play. CSS on load works above the fold and needs no JS |
| The photo slides **without** fading (opacity stays 1); only the text column also fades | Fading both | The family photo is likely the About page's LCP element; same rule as the hero: it is never transparent |
| The family photo is a static import with `placeholder="blur"`, `loading="eager"` and `fetchPriority="high"` | Default lazy loading | It's above the fold and likely the LCP element; lazy loading it would delay LCP |
| Photo: `public/family.jpg`, at least 1200×1500 at the source, shown at `aspect-[4/5] object-cover`, `sizes="(min-width: 768px) 50vw, 100vw"` | The file's own ratio | A fixed ratio reserves its space before the file loads (no CLS); 4:5 is close to the brother photos (3:4) |
| `familyPhotoAlt: LocalizedText` in `data/about.ts`, written after seeing the photo (Claude drafts, Nikos edits) | Generic alt ("Family photo") | Alt describes what's actually in the picture: who, where, doing what |
| `overflow-x-clip` on the About page's `<main>` | `overflow-x-hidden`; nothing | Sliding 32px from either side pushes past the 24px page padding at `md`. `clip` doesn't create a scroll container, so it won't break a future sticky header the way `hidden` would |
| Greek dishes: heading → intro → three cards in a row (`sm:grid-cols-3`) → Menu button, all centered; each card is the `dishPhotos` photo (4:3, blur) and the dish name as an `h3`; no price or description | Reusing `MenuPreview`; side-sliding the row | Decided in the grilling: the same featured dishes as Home, but a story page, not a menu. The row isn't image beside text, so it keeps `Reveal`'s fade-up from spec 4 |
| Card images use default lazy loading and `alt` = the dish name | Eager | They're below the fold. Same alt rule as spec 10 |
| The OG link-preview check (from the dropped spec 12) happens in this spec's verify step | Its own PR | It has no code; this is the last PR of the redesign |

## Out of scope

- A scroll-based side-slide anywhere (`Reveal` stays as specs 3 and 9 left it).
- The favicon (kept as is, by decision).
- Photos on the menu page.

## Acceptance criteria

- [ ] `/en/about` and `/el/about` show the family photo with `alt` = `familyPhotoAlt[locale]`, a blur placeholder, and `fetchpriority="high"`.
- [ ] From `md`, the photo is left of the Our story text; below `md`, it's above.
- [ ] With motion allowed, from `md`: on load the photo slides in from the left (always opaque) and the text slides in from the right. Below `md`, nothing slides.
- [ ] With reduced motion, or with JS disabled, everything is visible in place (CSS animations need no JS and end in the visible state).
- [ ] No horizontal scrollbar at any width, during or after the motion.
- [ ] The Greek dishes section shows one card per featured dish, in data order, each an `h3` with the dish name (in that locale) and an `img` with a blur placeholder, then the Menu button.
- [ ] The motion guard test passes (every new `animate-*` is behind `motion-safe:`).
- [ ] Manual: Lighthouse (mobile and desktop) on `/en/about` and `/el/about` is 99–100 with CLS 0; LCP is the family photo; scores in the PR's Evidence section.
- [ ] Manual: a link-preview debugger shows the Open Graph image, title and description for `/en` and `/el` on the deployed preview.
- [ ] `pnpm lint`, `format:check`, `tsc --noEmit`, `test` and `build` pass.

## Dependencies

- **Spec 4:** the About page and its test file.
- **Spec 7:** the keyframes-in-`@theme` pattern, the `animate-*` guard and the Vitest image stub.
- **Spec 10:** `data/dish-photos.ts`.
- **The family photo file.** Don't start until it exists.

## Tasks

One commit per task. Assertions go in `app/[locale]/about/page.test.tsx`.

1. **Family photo.**
   *Failing test first:* `it.each(["en", "el"])` expects an `img` with `alt` = `familyPhotoAlt[locale]`, a `style.backgroundImage` containing `data:image`, and `fetchpriority="high"`. **Red.** Then add `public/family.jpg`, `familyPhotoAlt` (with `satisfies LocalizedText`) and the static-import `<Image>` in Our story.
2. **Two-column layout.** `md:grid-cols-2` with the photo first and `aspect-[4/5] object-cover`. No unit test (layout): check by eye at 375, 768 and 1280 px.
3. **Dish cards.**
   *Failing test first:* within the Greek dishes section (`getByRole("heading", { name: dict.greekDishes }).closest("section")`), the `h3` texts equal the featured dish names in data order, and each card has an `img` with a blur placeholder. **Red.** Then render the cards from `menu.filter(d => d.featured)` and `dishPhotos`, between the intro and the Menu button.
4. **Slide-in on load.** Add `--animate-slide-in-left` (`translate: -2rem 0` → 0, opacity untouched) and `--animate-slide-in-right` (`opacity: 0; translate: 2rem 0` → visible) to `@theme`, apply them as `md:motion-safe:animate-…` to the photo and text columns, and add `overflow-x-clip` to `<main>`. The motion guard test stays green. No unit test (jsdom doesn't run CSS): check by eye, with reduced motion emulated, with JS off, and by dragging the window width for a horizontal scrollbar.
   *Watch out:* without `overflow-x-clip`, the 32px start position overflows at `md` and the whole page scrolls sideways for 600ms. That's easy to miss on a wide monitor.
5. **Verify** (no commit): Lighthouse on `/en/about` and `/el/about` (mobile and desktop, LCP = the family photo), and the OG link-preview check on the deployed preview.
