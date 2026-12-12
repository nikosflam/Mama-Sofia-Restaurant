# 18 · home-beer-band

## Goal

Add a short craft-beer band to Home, right after the menu preview: the beer photo beside a heading, one sentence and a button to the Beers section of the menu. Home's menu preview shows only food, so right now a place called Beerokouto has no beer on its Home page. **Ships last, and only if Home stays within the height budget.**

Photo: `src/assets/images/craft-beers-closeup.jpg` (1200×1500, 4:5; called `craft-beer-blossoms.jpg` in the brief). It's already in the repo.

## Decisions

| Decision | Rejected alternative | Why |
|---|---|---|
| **Gate:** after this PR, Home `scrollHeight` at 375px and 1280px must be ≤ the baseline (commit `1cd9462`, method in spec 16). If not, the PR is closed (not merged) and the decision goes in `INTERVIEW_NOTES.md` | Shipping it anyway; shrinking other sections to make room | The brief: Home must not get longer. The band is the one addition the brief allowed us to cut |
| New Server Component `components/beer-band.tsx`, placed right after `MenuPreview` inside a `Reveal` | Folding it into `MenuPreview` | It's a different message (drinks vs food) and is easy to remove if the gate fails. No state, so no client JS |
| `bg-charcoal text-sand`, `py-12 md:py-16` (shorter than the `py-16 md:py-24` of other sections) | `bg-sand`; the standard padding | A dark "bar" band stands apart from the white menu preview above it. Sand on charcoal is about 14:1, and the text isn't on the photo, so no overlay. Less padding because the brief asks for a *short* band |
| From `sm`, a `[2fr_3fr]` grid (`max-w-4xl`, `gap-8`, `items-center`): photo first, text right, left-aligned. Below `sm`, stacked, photo capped at `max-w-xs` (320px), centered | Side by side only from `md` | From `sm` it's already wide enough. Side by side keeps the 4:5 photo about 224–346px wide instead of a tall stacked block |
| The file's own 4:5, `object-cover rounded-sm` | Cropping to landscape | The bottles are vertical, and a landscape crop would cut them |
| `sizes="(min-width: 944px) 346px, (min-width: 640px) calc(40vw - 2rem), (min-width: 352px) 320px, calc(100vw - 2rem)"` | `40vw` | Real widths: (896px − 32px) × 2/5 ≈ 346px once the grid is at full width; `(100vw − 48px − 32px) × 0.4` from `sm` to that; the 320px cap; the full column below it |
| Lazy, `placeholder="blur"`, default quality | Eager | It's well below the fold |
| The button uses the hero's terracotta style, including its `focus-visible:ring-white ring-offset-charcoal` | The olive button | Olive on charcoal is too low-contrast for a button edge. The hero's button was made for a dark background, so its focus ring already works on charcoal |
| The link goes to `/${locale}/menu#beers` | `/menu` | The anchor from spec 13 drops the visitor on the beers instead of the top of the menu |
| Wording says **"craft beer"** (Nikos confirmed in Q31: the beers in the photo are the ones the place serves). It doesn't say "Greek craft beer", because the photo includes Funky Fluid (a Polish brewery) | "Greek craft beer" | Accurate for the range in the photo |
| New dictionary keys, drafts for Nikos to edit: `beerBandTitle` EN "Craft beer, served cold" / EL "Craft μπύρα, πάντα παγωμένη"; `beerBandText` EN "Cans and bottles from Greek and international craft breweries, ready to share at the table." / EL "Κουτάκια και μπουκάλια από ελληνικές και ξένες craft ζυθοποιίες, για να τα μοιραστείτε στο τραπέζι."; `beerBandCta` EN "See our beers" / EL "Δείτε τις μπύρες μας"; `photoAlt.beerBand` (Claude drafts after looking at the photo) | `data/` | Short UI text and alts live in the dictionaries (Q19), so the parity test covers them |

## Out of scope

- **Updating `data/menu.json` with the real beer list.** The menu currently lists Mythos, Fix Hellas, Alfa and Nissos Pilsner, while the photo shows the craft range the place actually serves (608, Funky Fluid, …). Until a follow-up data PR adds them, the band's link lands on a list that doesn't show those beers yet. It needs the owner's list with names, descriptions and prices in EN/EL.
- Any change to the menu preview.

## Acceptance criteria

- [ ] On `/en` and `/el`, the band comes right after the menu preview. The Home section-order test lists `beerBandTitle` after `menuPreview` (changed on purpose).
- [ ] The band has the `h2` `beerBandTitle`, the `beerBandText`, an `img` with `alt` = `photoAlt.beerBand[locale]` (lazy, blur), and a link named `beerBandCta` with `href="/{locale}/menu#beers"`.
- [ ] From `sm`, the photo is left of the text; below `sm`, it's above and ≤320px wide. It's 4:5 at 375, 640 and 1280px.
- [ ] The button's focus ring is visible on the charcoal background (keyboard check).
- [ ] **Gate:** Home `scrollHeight` at 375px and 1280px is ≤ the baseline (commit `1cd9462`). All the numbers (baseline, after 16, after 17, after 18) go in the PR's Evidence section.
- [ ] Manual: Lighthouse mobile and desktop on `/en` and `/el` is 99–100 with CLS 0.
- [ ] `pnpm lint`, `format:check`, `tsc --noEmit`, `test` and `build` pass.

## Dependencies

- **Spec 13:** the `#beers` anchor.
- **Specs 16 and 17** must both be merged first: the budget is checked after all Home changes. The baseline is the one measured on commit `1cd9462`.

## Tasks

One commit per task.

1. **The band.**
   *Failing test first:* a new `components/beer-band.test.tsx` (jsdom). For `it.each(["en", "el"])` it renders `BeerBand` with the real dictionary and expects the `h2` `dict.beerBandTitle`, the text `dict.beerBandText`, an `img` with `alt` = `dict.photoAlt.beerBand`, `loading="lazy"` and a `data:image` background, and a link named `dict.beerBandCta` with `href` = `/${locale}/menu#beers`. **Red:** the module doesn't exist. Then add the four dictionary keys and create the component.
2. **On Home, after the menu preview.**
   *Failing test first:* in `app/[locale]/page.test.tsx`, the section-order test expects `dict.beerBandTitle` right after `dict.menuPreview`. **Red.** Then render `<Reveal><BeerBand …/></Reveal>` after `MenuPreview`.
3. **Verify and gate** (no commit): the band at 375, 640 and 1280px, the keyboard focus ring, Home heights against the baseline, then Lighthouse. If the gate fails, stop and raise it: don't merge.
