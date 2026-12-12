# 14 · contact-header

## Goal

Replace the Contact page's plain sand intro with a photo header: the restaurant-tables photo at 3:2, with the `h1` and the intro line on the overlay.

Photo: `src/assets/images/taverna-terrace.jpg` (1600×1068, 3:2; called `restaurant-tables.jpg` in the brief). It's already in the repo.

## Decisions

| Decision | Rejected alternative | Why |
|---|---|---|
| Reuse `PhotoHeader` with `eager`, `aspectClassName="aspect-[3/2]"` | A Contact-specific header | Same structure as spec 12. It's the Contact page's LCP element, so it gets eager / high priority / quality 60 |
| The photo sits in a `max-w-3xl px-4 sm:px-6` column (the same column as the contact form below it) on the existing `bg-sand` section | Keep the `max-w-6xl` column; full-bleed | 3:2 at 1152px would be 768px tall. The `max-w-3xl` column makes `PhotoHeader`'s fixed `sizes` true for this page too (720px from `md`) |
| The file's own 3:2 ratio, no crop | 16:9 to match the Menu | 1600px wide covers the 720px column at 2× (1440px). The brief says the photos are already cropped as intended |
| Both the `h1` (`contactTitle`) and the `contactIntro` line go on the overlay | `h1` on the photo, intro below it | One header block, like the Menu page. Both are sand text over the proven overlay |
| The section padding drops from `py-16 md:py-24` to `py-8 md:py-12` | Keep it | The photo now gives the section its height. With the old padding the form would start below the fold on a phone |
| Alt in `photoAlt.contactHeader` (Claude drafts, Nikos edits the Greek) | Empty alt | Same rule as specs 12 and 13 |

## Out of scope

- The contact form, the details list and the social links (unchanged).
- Any change to `PhotoHeader` itself. If the intro line doesn't fit in the bottom half at 375px, shorten the copy or raise this before changing the overlay.

## Acceptance criteria

- [ ] `/en/contact` and `/el/contact` show the photo with `alt` = `photoAlt.contactHeader[locale]`, a blur placeholder, `fetchpriority="high"` and `loading="eager"`.
- [ ] The `h1` (`contactTitle`) and the `contactIntro` text are inside the photo header.
- [ ] The header is 3:2 at 375, 768 and 1280px, and the `h1` + intro sit in the bottom half at each (375px is the tight one: about 229px tall).
- [ ] The overlay contrast test from spec 12 is still green.
- [ ] Manual: Lighthouse mobile and desktop on `/en/contact` and `/el/contact` is 99–100 with CLS 0, and LCP is the header photo. Scores go in the PR's Evidence section.
- [ ] `pnpm lint`, `format:check`, `tsc --noEmit`, `test` and `build` pass.

## Dependencies

- **Spec 12:** `PhotoHeader` and the overlay test.

## Tasks

One commit per task.

1. **Contact header.**
   *Failing test first:* a new `app/[locale]/contact/page.test.tsx` (jsdom). For `it.each(["en", "el"])` it expects the `h1` `dict.contactTitle` and the text `dict.contactIntro` to be inside the same container as an `img` with `alt` = `dict.photoAlt.contactHeader`, `fetchpriority="high"` and a `data:image` background. **Red.** Then add `photoAlt.contactHeader` to both dictionaries and replace the intro block's contents with `PhotoHeader` in a `max-w-3xl` column.
   *Watch out:* the page renders `ContactForm` (a Client Component). If it needs browser APIs jsdom lacks, stub them in this test the way `app/[locale]/page.test.tsx` stubs `matchMedia`. Don't mock the form away: the test should render the real page.
2. **Verify** (no commit): the header at 375, 768 and 1280px (text in the bottom half), then Lighthouse.
