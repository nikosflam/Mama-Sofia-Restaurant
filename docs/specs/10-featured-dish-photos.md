# 10 · featured-dish-photos

## Goal

Show a real photo on each featured dish card in the Home menu preview (Lamb Moussaka, Greek Salad, Pork Souvlaki), all at the same 4:3 ratio with a blur placeholder. **Waits for the three photo files.**

## Decisions

| Decision | Rejected alternative | Why |
|---|---|---|
| A new `data/dish-photos.ts` maps a dish `id` to a **static import** (`{ "1": moussaka, … }`), and `photo?: string` is removed from `Dish` | `photo` strings in `menu.json` plus a generated `blurDataURL` (needs `sharp` as a new devDependency); no blur | Next generates the blur and the dimensions at build time. A missing file breaks the build. No new dependency, no generated data to keep in sync |
| The map lives in `data/` | `lib/` | It's content (which photo belongs to which dish), next to `about.ts` |
| Files: `public/dish-<slug>.jpg` (for example `dish-moussaka.jpg`), source at least 1600×1200 and 4:3 | Any size and ratio | The card is up to about 700 CSS px wide at `sm` (two columns), so 2× screens need about 1400px. 4:3 at the source means `object-cover` crops nothing important |
| The card keeps `aspect-[4/3] object-cover` and its current `sizes` | Using the file's own ratio | Every card is the same shape even if a photo isn't exactly 4:3: consistent ratio, no layout shift |
| `quality` stays the default (75, already in `images.qualities`) | 60 like the hero | These aren't LCP; detail on food matters more |
| `alt` stays the dish name | A longer description | The name is next to the photo, so the photo adds little information; the alt still tells a screen-reader user what the image is |
| A test checks every map key is a real `featured` dish id and every featured dish has a photo | Trusting review | A typo in an id would silently show no photo |

## Out of scope

- Photos for non-featured dishes or on the menu page.
- The About page's dish cards (spec 11 reuses this map).

## Acceptance criteria

- [ ] `data/dish-photos.ts` has one entry per featured dish id, and no other keys.
- [ ] `Dish` has no `photo` field, and `menu.json` has no `photo` keys.
- [ ] Each Home preview card shows an `img` with `alt` = the dish name in that locale and a blur placeholder.
- [ ] All three cards are the same height at each breakpoint (4:3 images).
- [ ] Manual: Lighthouse (mobile) on `/en` and `/el` is 99–100 with CLS 0.
- [ ] `pnpm lint`, `format:check`, `tsc --noEmit`, `test` and `build` pass.

## Dependencies

- **Spec 7:** the Vitest image-import stub.
- **The photo files.** Don't start until all three exist.

## Tasks

One commit per task.

1. **The map covers exactly the featured dishes.**
   *Failing test first:* a new `data/dish-photos.test.ts` (node) expects `Object.keys(dishPhotos).sort()` to equal the sorted ids of `menu.filter(d => d.featured)`. **Red:** the module doesn't exist. Then add the three files to `public/` and `data/dish-photos.ts` with the static imports.
2. **Cards use the map.**
   *Failing test first:* in `components/menu-preview.test.tsx`, each card has an `img` whose `alt` is the dish name and whose `style.backgroundImage` contains `data:image`. **Red.** Then render `dishPhotos[item.id]` with `placeholder="blur"` (drop the hard-coded `width`/`height`: the import has them).
3. **Remove `photo` from `Dish`.** Delete the field; `tsc --noEmit` is the check (any leftover use fails to compile). `data/images.test.ts` still passes: dish photos are now imports, checked by the build.
4. **Verify** (no commit): the three cards at 375, 640 and 1024 px, and Lighthouse.
