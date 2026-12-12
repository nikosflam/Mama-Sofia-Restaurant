# 22 · dietary-icons

## Goal

Mark vegetarian and vegan dishes on the Menu page with an icon after the dish name, explain the icons in a legend at the top of the menu, and add an "Ask our staff about allergens." line. Only flags the dish descriptions support ship now. Four dishes wait for the owner.

Icons: `src/assets/icons/vegetarian.svg` (green `#017f00`, 4.2:1 on sand) and `src/assets/icons/vegan.svg` (black). Both are already in the repo.

## Decisions

| Decision | Rejected alternative | Why |
|---|---|---|
| `types/menu.ts`: `export type Dietary = "vegetarian" \| "vegan"` and an optional `dietary?: Dietary[]` on `Dish` (absent = no flag) | Required `dietary: []` on all 25 records; reusing `allergens: string[]` | Optional keeps the JSON diff to the flagged dishes. Dietary choices and allergens are different things. `allergens` stays as it is (empty everywhere and read by nothing: noted, not deleted) |
| No `glutenFree` this round | Adding it to the union and the legend | No dish is gluten-free. The wheat-ear icon we had means "contains gluten", the opposite. Comes back with a crossed-out icon when a dish needs it |
| A vegan dish stores only `["vegan"]` and shows one icon | Storing both, showing two | Vegan already implies vegetarian. The legend says so in words. Two icons on every fries line is noise |
| Flags shipped: Simple Fries (16) vegan; Greek Salad (2), Strawberry Fields (20), Grilled Aubergine (26), Smokey Margarita (19) vegetarian | Shipping the owner's full list | The owner's list also marks Furaido Chicken (14, 22) vegan, which the descriptions contradict ("chicken thigh", "yuzu mayonnaise"), as they do for Truffle Fries (17: cheese, truffle mayo) and Tokyo Street Fries (18: gochujang mayo; furikake often contains fish). A wrong vegan mark can hurt a diner, so these four wait for owner confirmation (task line in `README.md`) |
| `data/menu.test.ts` asserts every `dietary` value has a key in `en.dietary`, the five expected flags are present, and no dish lists both | Trusting the `as Dish[]` cast; a separate runtime constant of allowed values | The cast checks nothing at runtime, so a typo like `"vegeterian"` would render a broken image with no label. The dictionary keys are already a runtime list of the flags we can label, so there's no extra constant to keep in sync |
| Icons are `next/image` static imports with `width={20} height={20}`, `alt` = the label | Inline `<svg>` components with `currentColor`; an sr-only `<span>` next to the icon | Next serves `.svg` imports unoptimized automatically. Fixed size reserves the space (no CLS). Inline SVG would repeat ~1 KB of path data per flagged dish. `alt` is the native text alternative; an extra span would be read twice |
| The icon map `Record<Dietary, StaticImageData>` lives in `app/[locale]/menu/page.tsx` | A shared `components/dietary-icon.tsx` | `MenuSection` and the legend, both in that file, are its only users |
| Icons go inside the dish's `h3`, after the name (`ms-2`, vertical alignment set by eye) | A separate line under the description | The heading then reads "Greek Salad Vegetarian" in a screen reader's heading list, so the flag travels with the dish |
| Legend between the page `PhotoHeader` and the first section: a `<ul>` of icon + visible label (icons with `alt=""`), then a `<p>` with the allergen line. Small text, no heading | A heading; `alt` text in the legend too | The visible label already says what the icon means, so a non-empty `alt` would make a screen reader say it twice |
| Copy: `dietary.vegetarian` EN "Vegetarian", EL "Χορτοφαγικό"; `dietary.vegan` EN "Vegan (also vegetarian)", EL "Vegan (κατάλληλο και για χορτοφάγους)"; `askAboutAllergens` EN "Ask our staff about allergens.", EL "Ρωτήστε το προσωπικό μας για τα αλλεργιογόνα." (Nikos edits the Greek) | Short alt labels and longer legend labels | One label per flag, used as both the dish `alt` and the legend text, so the two can't drift apart |
| Menu page only | Icons on the Home preview cards | None of the flagged dishes is `featured`, and a card icon would need its own legend |
| The Vitest image stub's pattern gains `svg` | A separate SVG stub | Same fake object. We pass our own `width`/`height`, so the stub's 1536×573 doesn't matter |

## Out of scope

- Gluten-free, and any allergen list per dish.
- The four pending dishes, until the owner confirms (then a one-line JSON change each, plus an EN/EL description fix if a description was wrong).
- Icons on Home.

## Acceptance criteria

- [ ] On `/en/menu` and `/el/menu`, the `h3` of each vegetarian dish contains an `img` with `alt` = `dict.dietary.vegetarian`. Simple Fries' `h3` contains one `img` with `alt` = `dict.dietary.vegan` and no vegetarian icon. Lamb Moussaka's `h3` contains no `img`.
- [ ] A legend sits after the page header and before `section#beers`: two list items with the icon (`alt=""`) and the visible labels, then the `askAboutAllergens` paragraph.
- [ ] `data/menu.test.ts` is green and fails on an unknown flag (try `"vegeterian"`) or a dish with both flags.
- [ ] `dietary` and `askAboutAllergens` exist in both dictionaries (parity test green).
- [ ] `README.md` has the owner-confirmation task line for dishes 14, 17, 18 and 22.
- [ ] Icons are 20×20, aligned with the dish name at 375, 768 and 1280px, and don't push the price onto a new line at 375px.
- [ ] Manual: Lighthouse mobile and desktop on `/en/menu` and `/el/menu` is 99–100 with CLS 0. Scores go in the PR's Evidence section.
- [ ] `pnpm lint`, `format:check`, `tsc --noEmit`, `test` and `build` pass.

## Dependencies

None. Spec 19 isn't needed: the Menu page uses no `Reveal`.

## Tasks

One commit per task.

1. **Dietary data is typed and guarded.**
   *Failing test first:* new `data/menu.test.ts` (node). (a) Dishes 2, 19, 20, 26 have `dietary: ["vegetarian"]` and dish 16 has `["vegan"]`. (b) Every value in every `dietary` array is a key of `en.dietary`. (c) No dish has both. **Red:** no dish has `dietary`, and `en.dietary` doesn't exist. Then add the type, the five flags in `data/menu.json`, and `dietary` in both dictionaries. Add the `README.md` task line.
   *Watch out:* (b) on its own passes when no dish is flagged (checking nothing), which is why (a) pins the expected flags.
2. **Flagged dishes show their icon.**
   *Failing test first:* in `app/[locale]/menu/page.test.tsx`, for `it.each(["en", "el"])`, use `within` on the dish `h3`s for the three cases in the first acceptance criterion. **Red.** Then add `svg` to the stub pattern in `vitest.config.mts`, add the icon map, and render the icons in `MenuSection`.
   *Watch out:* Next types `*.svg` imports as `any`, so TypeScript won't catch a wrong import. The test is what proves the right icon is on the right dish.
3. **Legend and allergen line.**
   *Failing test first:* the legend `ul` comes after the `h1` container and before `section#beers` (use `compareDocumentPosition`). It has two items whose text is the two labels and whose `img`s have `alt=""`, followed by the `askAboutAllergens` text. **Red.** Then add `askAboutAllergens` to both dictionaries and render the legend.
4. **Verify** (no commit): alignment at 375, 768 and 1280px, a VoiceOver pass over the heading list, then Lighthouse. Add the `INTERVIEW_NOTES.md` and `LEARNING_LOG.md` lines.
