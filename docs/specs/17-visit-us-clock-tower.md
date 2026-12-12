# 17 · visit-us-clock-tower

## Goal

Show the Clock Tower photo in Home's Visit Us section, beside the address and map link, and add a sentence that names the Clock Tower (Roloi) in EN and EL, so visitors know the landmark to look for.

Photo: `src/assets/images/taverna-clock-tower.jpg` (1200×1500, 4:5; called `clock-tower-roloi.jpg` in the brief). It's already in the repo.

## Decisions

| Decision | Rejected alternative | Why |
|---|---|---|
| From `md`, a `[2fr_3fr]` grid (`max-w-4xl`, `gap-8`, `items-center`): photo left, the details list right in one column, **left-aligned**. Below `md`, the photo stacks above the details, which stay centered as now | Keeping the three-column list under the photo | "Beside the address and map link" from the brief. Centered text next to a photo leaves a ragged gap on the photo side |
| The file's own **4:5** at every width (`aspect-[4/5] object-cover rounded-sm`) | A landscape crop below `md` | The tower is top-right and the "Taverna Mama Sofia" sign is bottom-left. A landscape crop loses one of them, and both are the point of the photo |
| Below `md`, the photo is capped at `max-w-sm` (384px) and centered | Full column width | At 640–767px a full-width 4:5 photo would be about 740px tall. Capping it keeps the section, and Home, shorter |
| `sizes="(min-width: 944px) 346px, (min-width: 768px) calc(40vw - 2rem), (min-width: 416px) 384px, calc(100vw - 2rem)"` | `40vw` | Real widths: (896px − 32px) × 2/5 ≈ 346px once the grid is at full width (viewport ≥ 896px + 48px padding); `(100vw − 48px − 32px) × 0.4` between `md` and that; the 384px cap; the full column below it |
| Lazy, `placeholder="blur"`, default quality. No overlay | Eager; an overlay | It's at the bottom of Home, and no text sits on it |
| New key `visitUsLandmark`, shown as the first line of the address `dd`, above the street address. EN: "Find us in the Old Town, right below the Clock Tower (Roloi)." EL draft: "Θα μας βρείτε στην Παλιά Πόλη, ακριβώς κάτω από τον Πύργο του Ρολογιού (Ρολόι)." Nikos edits the Greek | A separate paragraph under the `h2` | It belongs to "where are we", next to the address and the map link |
| A test checks the EN text contains "Clock Tower" and "Roloi", and the EL text contains "Ρολόι" | Only checking that the key exists | The brief requires the copy to **name** the landmark in both languages. The parity test only proves the key exists and isn't empty |
| Alt in `photoAlt.clockTower` (Claude drafts, Nikos edits the Greek) | Empty alt | Same rule as the other new photos. The photo shows the landmark the new sentence names |
| Height: record Home `scrollHeight` at 375px and 1280px against the baseline (commit `1cd9462`, method in spec 16). If spec 16 has merged and Home is now **above** the baseline, raise it before merging. If 16 hasn't merged, just record the numbers: Home is expected to be over until 16's saving lands | Waiting for spec 18 | The budget is checked after the last Home PR, but spec 18 only adds height. Finding the overrun here leaves room to choose |

## Out of scope

- The Contact page's details list (unchanged; it has its own header from spec 14).
- Embedding a map.

## Acceptance criteria

- [ ] On `/en` and `/el`, Visit Us shows an `img` with `alt` = `photoAlt.clockTower[locale]`, lazy, with a blur placeholder.
- [ ] The address `dd` starts with `visitUsLandmark`: EN contains "Clock Tower" and "Roloi", EL contains "Ρολόι".
- [ ] From `md`, the photo is left of a one-column, left-aligned details list. Below `md`, the photo (≤384px wide) is above the centered list. It's 4:5 at 375, 768 and 1280px.
- [ ] Home heights at 375px and 1280px recorded against the baseline (commit `1cd9462`) in the PR's Evidence section.
- [ ] Manual: Lighthouse mobile and desktop on `/en` and `/el` is 99–100 with CLS 0.
- [ ] `pnpm lint`, `format:check`, `tsc --noEmit`, `test` and `build` pass.

## Dependencies

- None in code: 17 can be built and merged before or after spec 16. The height baseline is measured on commit `1cd9462` (method in spec 16). If 17 starts before 16, it measures the baseline and records it for 16 and 18.

## Tasks

One commit per task. A new `components/visit-us.test.tsx` (jsdom) renders `VisitUs` with the real dictionary for each locale.

1. **Landmark sentence.**
   *Failing test first:* `it.each(["en", "el"])`: the `dd` after the `dt` `dict.address` starts with `dict.visitUsLandmark`. A separate test checks that EN `visitUsLandmark` contains "Clock Tower" and "Roloi" and EL contains "Ρολόι". **Red:** the key doesn't exist. Then add the key to both dictionaries, add it to `VisitUsProps`, and render it.
2. **Clock Tower photo.**
   *Failing test first:* `it.each(["en", "el"])`: the section has an `img` with `alt` = `dict.photoAlt.clockTower`, `loading="lazy"` and a `data:image` background. **Red.** Then add `photoAlt.clockTower`, the static-import `<Image>`, and the grid (`md:grid-cols-1 md:text-left` on the list, replacing `md:grid-cols-3`). The layout has no unit test (jsdom doesn't do layout), so check it by eye in the verify step.
3. **Verify** (no commit): Visit Us at 375, 640, 768 and 1280px, Home heights against the baseline, then Lighthouse.
