# 13 · menu-beer-banner

## Goal

Put a short photo banner on the Beers section of the Menu page, with the "Beers" `h2` on the photo, and give that section the anchor `#beers` so the Home beer band (spec 18) can link straight to it.

Photo: `src/assets/images/craft-beer-lineup.jpg` (2000×1125, 16:9; called `menu-header-beer.jpg` in the brief). It's already in the repo.

## Decisions

| Decision | Rejected alternative | Why |
|---|---|---|
| A **3:1 banner** (`aspect-[3/1]`, `object-cover`), not a 16:9 header | Full 16:9; moving Beers below Dishes | Beers is the first section, right under spec 12's 16:9 page header. Two 16:9 photos in a row read as two heroes, while a 3:1 strip reads as a section label. Beer-first stays because it's the identity of a place called Beerokouto |
| Reuse `PhotoHeader` from spec 12, **without** `eager` | A separate banner component | Same image + overlay + text structure, and the overlay contrast test already covers it. It isn't the LCP element (spec 12's header is), so it keeps the defaults: lazy, quality 75 |
| `MenuSection` gets two optional props: `id?: string` and `photo?: { image: StaticImageData; alt: string }`. With `photo`, the `h2` renders inside `PhotoHeader`; without it, it stays as it is | Special-casing beers inside `MenuSection`; a separate `BeerSection` | The section stays generic, and Drinks and Dishes render exactly as before. A future wine banner is one more prop at the call site |
| Anchor `id="beers"` (the same in both locales) on the Beers `<section>` | A localized id (`#mpires`); an id on the heading | The link in spec 18 is built in code, and one id works for both locales. The header isn't sticky, so no `scroll-margin-top` is needed |
| `object-position` is set by eye if the center crop cuts the bottles (default `object-center`) | Re-cropping the file | A 3:1 window over a 16:9 file drops 44% of the height. Moving the window is a CSS class, not a new asset |
| Alt in `photoAlt.beerBanner` (Claude drafts, Nikos edits the Greek) | Empty alt (decorative) | The brief asks for EN/EL alt on every new photo. The banner shows real beers the place serves |

## Out of scope

- A banner for Drinks, Dishes or wine.
- The Home beer band (spec 18).

## Acceptance criteria

- [ ] On `/en/menu` and `/el/menu`, the section with `id="beers"` contains the `h2` `dict.beers` and an `img` with `alt` = `photoAlt.beerBanner[locale]` and a blur placeholder, **without** `fetchpriority="high"`.
- [ ] The Drinks and Dishes sections contain no `img`.
- [ ] The banner is 3:1 at 375, 768 and 1280px, the `h2` sits in the bottom half, and the bottles aren't cut off at the top.
- [ ] `/en/menu#beers` scrolls to the Beers section.
- [ ] The overlay contrast test from spec 12 is still green (no new overlay classes).
- [ ] Manual: Lighthouse mobile and desktop on `/en/menu` and `/el/menu` is 99–100 with CLS 0, and LCP is still spec 12's header. Scores go in the PR's Evidence section.
- [ ] `pnpm lint`, `format:check`, `tsc --noEmit`, `test` and `build` pass.

## Dependencies

- **Spec 12:** `PhotoHeader`, the overlay test and `app/[locale]/menu/page.test.tsx`.

## Tasks

One commit per task. Assertions go in `app/[locale]/menu/page.test.tsx`.

1. **Beers section has the anchor and the banner.**
   *Failing test first:* `it.each(["en", "el"])`: `container.querySelector("section#beers")` exists. Within it are the `h2` `dict.beers` and an `img` with `alt` = `dict.photoAlt.beerBanner`, a `data:image` background, and no `fetchpriority="high"`. In the same test, the sections whose `h2` is `dict.drinks` or `dict.dishes` contain no `img`. That part is already true; it guards against the photo landing on every section. **Red** (no `#beers`). Then add `photoAlt.beerBanner` to both dictionaries, add `id` and `photo` to `MenuSection`, and pass them for beers only.
2. **Verify** (no commit): the banner at 375, 768 and 1280px (adjust `object-position` if needed), `/en/menu#beers`, then Lighthouse.
