# 15 · about-photo

## Goal

Put the brothers photo at the top of the About page, beside the Our story text. Add a visibly marked placeholder for the longer family story, and remove the three dish cards from Greek dishes (Home's menu preview already shows them). This spec **replaces spec 11's unshipped tasks** (family photo, two-column layout, slide-in).

Photo: `src/assets/images/staff-tasting-beer.jpg` (1200×1600, 3:4; called `brothers-cheers.jpg` in the brief). It's already in the repo.

## Decisions

| Decision | Rejected alternative | Why |
|---|---|---|
| Our story becomes a two-column grid from `md` (`md:grid-cols-2 gap-8`, photo left, text right with its `h2`); stacked below `md`, photo first | Photo above the text at every width | At the file's 3:4 in a 720px column, a full-width photo would be 960px tall and push all the text below the fold on desktop |
| The file's own **3:4** (`aspect-[3/4] object-cover`) | Spec 11's 4:5 | No crop: the photo was cropped on purpose. The fixed aspect box still prevents CLS |
| `placeholder="blur"`, `loading="eager"`, `fetchPriority="high"`, default quality (75) | Lazy loading; quality 60 | It's above the fold and likely the About page's LCP element. At about 344 CSS px wide the file is small, so 60 isn't needed |
| `sizes="(min-width: 768px) 344px, (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)"` | `50vw` | The real width: (720px column − 32px gap) / 2 = 344px from `md`; the full column width below `md` |
| **No slide-in animation** | Spec 11's `slide-in-left`/`-right` keyframes | Keeps the PR to one concern. It can come back as its own spec |
| Alt in `photoAlt.brothersCheers` in the dictionaries (Claude drafts after looking at the photo, Nikos edits the Greek). Spec 16 reuses the same key on Home | `familyPhotoAlt` in `data/about.ts` (spec 11's plan) | Agreed in the grilling: new photo alts go in the dictionaries so the parity test covers them |
| `familyStoryMore: LocalizedParagraphs` in `data/about.ts` (with `satisfies`), rendered right after `familyStory` in the same column. Draft text, visibly a placeholder: EN "[Placeholder] More of the Mama Sofia story, from 1967 to today, will be added here." EL "[Προσωρινό κείμενο] Εδώ θα προστεθεί περισσότερη από την ιστορία της Μαμάς Σοφίας, από το 1967 μέχρι σήμερα." | Rendering nothing until the real text exists | Requested in the brief. It's live on the deployed site, so it says what it is, has a line in `README.md`'s task list, and is listed in the PR as an intentional placeholder (review checklist) |
| Remove **only** the dish-card list from Greek dishes. Heading, intro and Menu button stay | Removing the whole section | The brief asks to remove the duplicated three-dish block. The intro and the Menu link are About-page content, not a duplicate |
| Imports that become unused (`dishPhotos`, `menuData`, `Dish`, `featuredDishes`) are deleted, and so is the "featured dish cards" test | Leaving them | Our change made them unused (surgical changes rule). `dishPhotos` stays in use by `MenuPreview` |
| Spec 11 gets a "Superseded by spec 15" line at the top (done when this spec was written) | Deleting spec 11 | Its decisions table still explains what was considered |

## Out of scope

- The brother tabs on About (spec 16).
- The slide-in animation and `overflow-x-clip` from spec 11.
- The real long-form story text (waits for the owner).

## Acceptance criteria

- [ ] `/en/about` and `/el/about` show an `img` with `alt` = `photoAlt.brothersCheers[locale]`, a blur placeholder, `fetchpriority="high"` and `loading="eager"`.
- [ ] From `md`, the photo is left of the Our story text; below `md`, it's above. It's 3:4 at 375, 768 and 1280px.
- [ ] Our story shows every `familyStory[locale]` paragraph, then every `familyStoryMore[locale]` paragraph.
- [ ] The Greek dishes section has its heading, intro and Menu link, and no `img` and no `h3`.
- [ ] `README.md`'s task list has a line for replacing the placeholder story.
- [ ] Manual: Lighthouse mobile and desktop on `/en/about` and `/el/about` is 99–100 with CLS 0, and LCP is the brothers photo. Scores go in the PR's Evidence section, along with the intentional placeholder.
- [ ] `pnpm lint`, `format:check`, `tsc --noEmit`, `test` and `build` pass.

## Dependencies

- Spec 7: the Vitest image-import stub.
- Owner-confirmed: Mama Sofia opened in 1967 (grilling, Q30).

## Tasks

One commit per task. Assertions go in `app/[locale]/about/page.test.tsx`.

1. **Brothers photo beside Our story.**
   *Failing test first:* `it.each(["en", "el"])`: within the Our story section, an `img` with `alt` = `dict.photoAlt.brothersCheers`, `fetchpriority="high"` and a `data:image` background. **Red.** Then add `photoAlt.brothersCheers` to both dictionaries and the static-import `<Image>` in the two-column grid. The layout itself has no unit test (jsdom doesn't do layout), so check it by eye in the verify step.
2. **Placeholder story.**
   *Failing test first:* the Our story section contains each `familyStoryMore[locale]` paragraph, after the last `familyStory[locale]` paragraph. **Red:** the export doesn't exist. Then add `familyStoryMore` and render it, and add the `README.md` task line.
3. **Remove the dish cards.**
   *Failing test first:* the Greek dishes section (`getByRole("heading", { name: dict.greekDishes }).closest("section")`) contains no `img` and no `h3`. **Red:** the cards are there. Then delete the list, its unused imports and the old "featured dish cards" test.
   *Watch out:* `tsc --noEmit` won't flag an unused import, but `pnpm lint` will. Run lint before committing.
4. **Verify** (no commit): the layout at 375, 768 and 1280px, then Lighthouse.
