# 12 · menu-header

## Goal

Give the Menu page a photo header: the table-spread photo at 16:9 with the page `h1` on top of it, on a dark overlay that keeps the text at 4.5:1 or better. It also introduces `PhotoHeader`, the component specs 13 and 14 reuse, and a test that proves the overlay's contrast.

Photo: `src/assets/images/food-spread-pizza.jpg` (2000×1125, 16:9; called `menu-header-table.jpg` in the brief). It's already in the repo.

## Decisions

| Decision | Rejected alternative | Why |
|---|---|---|
| New Server Component `components/photo-header.tsx`: props `image: StaticImageData`, `alt`, `aspectClassName`, `eager?: boolean`, `children` (the heading and any text on the photo) | Inline markup on each page | Three uses (Menu header, beer banner, Contact header) share the same image + overlay + text structure. The overlay is the part that has to stay right for contrast, so it should exist in one place |
| The header sits in the page's existing `max-w-3xl` column, at the file's own ratio (`aspect-video` here), `rounded-sm` | Full-bleed | Full-bleed 16:9 at 1440px is 810px tall, so we'd have to crop. The column is the width the menu list already uses |
| `fill` + `object-cover` inside a box with a fixed aspect class | The import's own width/height on the `<img>` | The CSS box reserves the space before the file loads (no CLS), and the same component works for 16:9, 3:1 and 3:2 |
| One `sizes` value, inside the component: `(min-width: 768px) 720px, (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)` | `100vw` | It's the real column width: `max-w-3xl` (768px) minus `px-6` from `sm`, minus `px-4` below. With `100vw`, a 1440px screen would download an image twice as wide as needed |
| Overlay: `bg-linear-to-t from-charcoal/80 via-charcoal/70 via-50% to-transparent`, text bottom-aligned with `justify-end` and kept in the bottom half | A flat `bg-charcoal/70` over the whole photo; relying on axe/Lighthouse | Worst case is pure white under the text: sand on charcoal/70 over white is **5.15:1** (charcoal/65 is only 4.34). The gradient keeps the top of the photo bright. axe and Lighthouse mark text over images as "needs review" and never fail it, so they can't prove this |
| A test reads the `--color-sand` and `--color-charcoal` hex values from `app/globals.css` and every `from-`/`via-charcoal/NN` stop in `photo-header.tsx`. It asserts the WCAG contrast of sand over the **lowest** stop blended over white is ≥ 4.5 | Hard-coding the colors in the test | If someone changes a token or lowers a stop, the test fails. The contrast helper lives in the test file because nothing else uses it |
| `eager` turns on `loading="eager"`, `fetchPriority="high"` and `quality={60}`. Menu passes it | Default lazy loading | It's the Menu page's LCP element. 60 matches the hero and is already in `images.qualities` (`image-quality.test.ts` stays green) |
| `placeholder="blur"` always | No placeholder | Same as every other static-import photo |
| Alt in `dictionaries/*.json` as `photoAlt.menuHeader` (Claude drafts after looking at the photo, Nikos edits the Greek) | `data/` | Agreed in the grilling: the parity and no-empty-values tests then cover it. `photoAlt` is a nested object that specs 13–18 add to |
| Text on the photo is `text-sand` | White | Sand is the token the contrast test uses. White would also pass, but would be a second color to prove |

## Out of scope

- The beer banner (spec 13) and the Contact header (spec 14).
- The wine photo (`wine-bottles.jpg`): waits for the owner to confirm wines go on the menu.
- Any change to the menu list itself.

## Acceptance criteria

- [ ] `/en/menu` and `/el/menu` show the photo with `alt` = `photoAlt.menuHeader[locale]`, a blur placeholder, `fetchpriority="high"` and `loading="eager"`.
- [ ] The page's only `h1` is inside the photo header, bottom-left, in sand.
- [ ] The overlay contrast test passes, and fails if a `charcoal` stop in `photo-header.tsx` goes below `/70`.
- [ ] The header box is 16:9 at 375, 768 and 1280px, and the `h1` sits in the bottom half at each.
- [ ] `photoAlt.menuHeader` exists in both dictionaries (parity test green).
- [ ] Manual: Lighthouse mobile and desktop on `/en/menu` and `/el/menu` is 99–100 with CLS 0, and LCP is the header photo. Scores go in the PR's Evidence section.
- [ ] `pnpm lint`, `format:check`, `tsc --noEmit`, `test` and `build` pass.

## Dependencies

- Spec 7: the Vitest image-import stub.

## Tasks

One commit per task.

1. **Overlay contrast is proven.**
   *Failing test first:* `components/photo-header.test.tsx` (node is enough). It parses the two hex tokens from `app/globals.css` and every `(from|via)-charcoal/(\d+)` in `components/photo-header.tsx`. It asserts at least one stop was found (so the test can't pass by checking nothing) and that sand over the lowest stop blended over white is ≥ 4.5:1. **Red:** the component file doesn't exist. Then create `PhotoHeader` with the overlay from the decisions table.
   *Watch out:* Tailwind only generates classes it finds written out in full. `from-charcoal/${alpha}` built at runtime would produce no CSS at all, which is also why the test can read the stops from the source.
2. **Menu page uses it.**
   *Failing test first:* a new `app/[locale]/menu/page.test.tsx` (jsdom). For `it.each(["en", "el"])` it expects the `h1` (`dict.menu`) to be inside the same container as an `img` with `alt` = `dict.photoAlt.menuHeader`, `fetchpriority="high"`, and a `style.backgroundImage` containing `data:image`. **Red.** Then add `photoAlt.menuHeader` to both dictionaries and replace the Menu page's plain `h1` with `<PhotoHeader eager …><h1>…</h1></PhotoHeader>`.
3. **Verify** (no commit): the header at 375, 768 and 1280px (16:9, `h1` in the bottom half, readable over the brightest part of the photo), then Lighthouse.
