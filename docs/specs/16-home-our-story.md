# 16 · home-our-story

## Goal

Make Home shorter. The brother picker moves from Home to the About page. Home's About section becomes a short **Our story** teaser: the brothers photo beside 2–3 sentences ("since 1967") and an "About" button to the About page.

Photo: `src/assets/images/staff-tasting-beer.jpg` (the same file and alt as spec 15).

## Decisions

| Decision | Rejected alternative | Why |
|---|---|---|
| The picker moves to About, under a new `h2` that reuses `meetTheFamily`, between Our story and Greek dishes | Keeping the picker on Home and adding the photo | The picker panel alone is `md:min-h-[36rem]`, plus five paragraphs per brother on a phone. Moving it is the biggest height saving on Home, and it puts the brothers on the page the button points to (right now About has no brothers at all) |
| `components/about.tsx` is split: the tablist + panels become **`components/brother-tabs.tsx`** (Client Component: it holds the selected tab in state). The Home teaser is a new **Server Component** `components/our-story-teaser.tsx`. `about.tsx` is deleted | A `showTabs` prop on `About` | A boolean that switches between two different components is two components in one. The teaser has no state, so as a Server Component it sends no JS to the browser |
| `components/about.test.tsx` → `components/brother-tabs.test.tsx` (`git mv`). The tab and **`inert`** assertions stay unchanged; the Home-only tests move to the Home page test | Rewriting the tests | Those tests already prove the brief's "hidden panel is inert" requirement (React 19 renders `inert` as a real attribute). Moving the file keeps that history in `git log --follow` |
| `BrotherTabs` props: `locale` and `label` (`chooseBrother`) only | Passing the dictionary | Props of a Client Component are serialized into the page, so pass only what it uses (same rule as before) |
| On About, the panel image's `sizes` becomes `(min-width: 768px) 288px, (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)` | Keeping `40vw` | About's column is 720px, so the `2fr` side of the panel is about 288px. `40vw` would download a 512px image at 1280px. The brief requires `sizes` to match real widths |
| The teaser keeps `id="about"` and `bg-sand`. Its `h2` changes from `about` to the existing `ourStory` key | A new id | The hero's scroll cue links to `#about` |
| Teaser layout: `max-w-4xl px-6` container. From `md`, a `[2fr_3fr]` grid with `gap-8` and `items-center`: photo (3:4, `object-cover`, `rounded-sm`) left; `h2`, text and button right. Stacked below `md`, photo first | Reusing the old centered layout | The photo is the point of the new teaser, and side by side keeps it short on desktop |
| `sizes="(min-width: 896px) 327px, (min-width: 768px) calc(40vw - 2rem), calc(100vw - 3rem)"` | `40vw` | Real widths: (848px content − 32px gap) × 2/5 ≈ 327px when the container is at full width; `(100vw − 48px − 32px) × 0.4` between `md` and 896px; the full width minus `px-6` below `md` |
| Lazy loading, `placeholder="blur"`, default quality | Eager | It's below the hero, so not LCP |
| Button text is the existing `about` key ("About" / its EL value), using the current olive button style | `meetTheFamily` | Nikos's decision (grilling, Q27). Next to the "Our story" heading and the text, an "About" button's purpose is clear (WCAG 2.4.4 allows link purpose from context) |
| Teaser text: `ourStoryTeaser: LocalizedText` in `data/about.ts` (with `satisfies`), which **replaces** `aboutTeaser` (deleted: unused after this change). Draft — EN: "Mama Sofia has been part of Rhodes Old Town since 1967. Today brothers Dimitris and Sotiris carry the family table forward: drinks and craft beer from one, Greek plates from the other." EL: "Η Μαμά Σοφία είναι κομμάτι της Παλιάς Πόλης της Ρόδου από το 1967. Σήμερα τα αδέλφια Δημήτρης και Σωτήρης συνεχίζουν το οικογενειακό τραπέζι: ο ένας με ποτά και craft μπύρες, ο άλλος με ελληνικά πιάτα." Nikos edits the Greek | Dictionaries | It's content, and `data/about.ts` is where the About content already lives. 1967 is owner-confirmed (Q30) |
| **Height budget.** The baseline is measured **once**, on commit `1cd9462` (the last `main` before any photo PR), by whichever Home PR (16, 17 or 18) starts first: `git switch --detach 1cd9462`, `pnpm build && pnpm start`, open `/en` at 375×812 and 1280×800 in the DevTools device toolbar, scroll to the bottom (so fonts and lazy images settle), then run `document.documentElement.scrollHeight` in the console. Later Home PRs copy those numbers instead of measuring again | Eyeballing it; measuring "on `main` before this PR" | "Home must not get longer" needs a number to check against. A fixed commit keeps the baseline the same whatever order 16 and 17 merge in. Measured on `main`, it would already include the clock tower photo if 17 landed first, and the budget would quietly get looser |

## Out of scope

- Visit Us (spec 17) and the beer band (spec 18).
- Converting the brother photos (`/dimitris.jpg`, `/sotiris.jpg`) to static imports.

## Acceptance criteria

- [ ] Home has no `tablist`. The section `#about` has the `h2` `ourStory`, the `ourStoryTeaser[locale]` text, an `img` with `alt` = `photoAlt.brothersCheers[locale]` (lazy, blur), and a link named `dict.about` to `/{locale}/about`.
- [ ] The Home section-order test lists `ourStory` first (changed on purpose from `about`).
- [ ] About shows, in order: Our story, the `meetTheFamily` `h2` with the brother tablist (labelled `chooseBrother`), then Greek dishes.
- [ ] All tab tests pass in `brother-tabs.test.tsx`, including "only the selected panel is not `inert`".
- [ ] `components/about.tsx` and `aboutTeaser` no longer exist.
- [ ] Home `scrollHeight` at 375px and 1280px is below the baseline. Baseline and new numbers go in the PR's Evidence section.
- [ ] Manual: Lighthouse mobile and desktop on `/en`, `/el`, `/en/about` and `/el/about` is 99–100 with CLS 0.
- [ ] `pnpm lint`, `format:check`, `tsc --noEmit`, `test` and `build` pass.

## Dependencies

- **Spec 15:** `photoAlt.brothersCheers` and the About page's new Our story layout.

## Tasks

One commit per task.

0. **Baseline** (no commit): if spec 17 already recorded the baseline, copy its numbers. Otherwise measure Home's `scrollHeight` on commit `1cd9462` as described above, and note it for the PR.
1. **Extract `BrotherTabs`.**
   *Failing test first:* `git mv components/about.test.tsx components/brother-tabs.test.tsx`, then point the "brother tabs" block at `BrotherTabs` from `./brother-tabs`. **Red:** the module doesn't exist. Then move the tablist and panels into `brother-tabs.tsx`, with `About` rendering `<BrotherTabs>` for now (Home looks the same after this commit). Leave the Home-only tests in the file for now: they still render `About`.
2. **Tabs on the About page.**
   *Failing test first:* in `app/[locale]/about/page.test.tsx`, for `it.each(["en", "el"])`: the `h2` `dict.meetTheFamily` exists, a `tablist` named `dict.chooseBrother` follows it, and the `h2` order is `ourStory`, `meetTheFamily`, `greekDishes`. **Red.** Then add the section with `BrotherTabs` and fix the panel `sizes`.
3. **Home teaser replaces the picker.**
   *Failing test first:* in `app/[locale]/page.test.tsx`: the order test expects `dict.ourStory` first. `section#about` contains the teaser text, an `img` with `alt` = `dict.photoAlt.brothersCheers` and no `fetchpriority="high"`, and a link named `dict.about` with `href="/en/about"`. `queryByRole("tablist")` is `null`. **Red.** Then add `ourStoryTeaser`, create `OurStoryTeaser`, use it on Home, and delete `components/about.tsx`, `aboutTeaser` and the Home-only tests left in `brother-tabs.test.tsx` (now covered by the Home page test).
   *Watch out:* Home passed `About` a hand-picked `dictionary` object because it was a Client Component. `OurStoryTeaser` is a Server Component, so its props aren't serialized, but still pass only the strings it uses, so its type documents what it needs.
4. **Verify** (no commit): Home heights against the baseline, the teaser and About at 375, 768 and 1280px, keyboard through the tabs on About, then Lighthouse.
