# 6 · home-about-teaser

## Goal

Rework the Home About section into a heading, a short teaser, the brother picker and a "Meet the family" link to `/about`, and put Home's sections in the new order: hero → social links → About → menu preview → reviews → Events → Visit Us → footer.

## Decisions

| Decision | Rejected alternative | Why |
|---|---|---|
| The section reads: heading (`about`) → teaser → picker → "Meet the family" link | The link right under the teaser | The picker is the content people came for; the link is the "want more?" step after it |
| The teaser is content: `aboutTeaser: LocalizedText` in `data/about.ts` (1–2 sentences, EN/EL drafted by Claude, edited by Nikos) | A dictionary key; reusing `familyStory` | Story text lives in `data/about.ts`; reusing `familyStory` would repeat the About page word for word |
| Link label: a new dictionary key, `meetTheFamily` | Reusing `about` | "About" alone says less about where the link goes |
| The link is a button-styled `<Link>` with the menu preview CTA's classes (olive, `motion-safe:` hover lift and press) | A plain text link | Consistent with the other section CTAs; the motion guard test (`motion-classes.test.ts`) already covers it |
| `About` receives only the strings it uses (`about`, `chooseBrother`, `meetTheFamily`) | The whole dictionary | It's a Client Component: its props are serialized into the page (existing comment in `page.tsx`) |
| Visit Us moves after Events, and the order of the others is as fixed in the brief | Dropping Visit Us | Decided in the grilling. The footer links to `#visit-us`, so it must stay on Home |
| The picker stays as it is in this PR | Converting it to tabs now | One concern per PR; tabs and crossfade are spec 8 |

## Out of scope

- The picker's ARIA and crossfade (spec 8).
- The hero (spec 7) and the social links stagger (spec 9).
- Any change to the sections' own content.

## Acceptance criteria

- [ ] The Home About section shows `aboutTeaser[locale]` under its heading, and a link named `dict.meetTheFamily` with `href="/${locale}/about"` after the picker.
- [ ] The section `h2` headings on `/en` appear in this order: About, the menu preview title, the reviews title, Events, Visit Us.
- [ ] The social links strip still comes directly after the hero.
- [ ] Footer anchors `#visit-us` and `#events` still scroll to their sections.
- [ ] `meetTheFamily` exists in both dictionaries (the parity test passes).
- [ ] Manual: Lighthouse (mobile) on `/en` and `/el` stays 99–100 with CLS 0.
- [ ] `pnpm lint`, `format:check`, `tsc --noEmit`, `test` and `build` pass.

## Dependencies

- **Spec 4:** `/about` exists, and `components/about.test.tsx` exists (created there).

## Tasks

One commit per task.

1. **Teaser text.**
   *Failing test first:* in `components/about.test.tsx`, `it.each(["en", "el"])` expects the text `aboutTeaser[locale]`. **Red.** Then add `aboutTeaser` to `data/about.ts` (with `satisfies LocalizedText`) and render it under the heading.
2. **"Meet the family" link.**
   *Failing test first:* expect a link named `dictionary.meetTheFamily` with `href="/en/about"`. **Red.** Then add the key to both dictionaries, the prop, and the `<Link>` after the picker, and pass the string from `page.tsx`.
3. **Section order.**
   *Failing test first:* a new `app/[locale]/page.test.tsx` (jsdom) renders `await Page({ params: Promise.resolve({ locale: "en" }) })` and expects the `h2` texts, in document order, to be `[dict.about, dict.menuPreview, dict.reviewsTitle, dict.events, dict.visitUs]`. Stub `matchMedia` and `IntersectionObserver` as in spec 4 (`Reveal` uses them). **Red:** the menu preview is before About and Visit Us is before Events. Then reorder the JSX in `page.tsx`.
   *Watch out:* Events renders `null` when there are no events. If the data ever empties, this test fails, and the fix is test-only data, not deleting the assertion.
4. **Verify** (no commit): the footer anchors, both locales by eye, JS off, Lighthouse.
