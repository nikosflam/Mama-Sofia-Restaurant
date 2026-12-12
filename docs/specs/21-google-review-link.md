# 21 · google-review-link

## Goal

Add a **"Review us on Google"** link to the Home Reviews section that opens Google's write-a-review form for the restaurant. The URL is one constant, `site.googleReviewUrl` in `lib/site.ts`, so it can be swapped later without touching a component.

## Decisions

| Decision | Rejected alternative | Why |
|---|---|---|
| `googleReviewUrl` in the `site` object in `lib/site.ts`, next to `mapUrl` and `socialUrls` | A new `src/config/site.ts` | All business details already live in `lib/site.ts`. A second config file would split them |
| Value: `https://search.google.com/local/writereview?placeid=<Place ID>`. Nikos looks up the Place ID with Google's Place ID Finder before task 1 | The Maps place URL (`site.mapUrl`); the `0x…:0x…` id inside it | The write-review URL opens the review box directly, so it's one click instead of two. The hex pair in `mapUrl` is a different identifier that this URL doesn't accept. Fallback if the Place ID isn't there in time: a copy of `mapUrl` with a `TODO`, and the URL test below is skipped with a reason |
| The link is rendered inside the carousel's `<section>`, below the slides. `Reviews` (Server Component) builds the `<a>` and passes it to `ReviewsCarousel` as `children`; the carousel renders `{children}` at the end of its `max-w-5xl` container | Rendering the link after `<ReviewsCarousel>` in `Reviews`; moving the `<section>` out of the carousel | The carousel owns the `<section>` and its `h2`, so a link placed after it would sit outside the Reviews landmark. Passing server-rendered JSX as `children` to a Client Component is the standard pattern: the link stays server HTML and adds no client JS. Moving the section would be a refactor nobody asked for |
| A text link styled like the Visit Us links (underline, `focus-visible:ring-olive`), centred | A button; a Google logo | It leaves the site, so it's a link. A logo would mean an extra asset and Google's brand rules. The words "on Google" already say where it goes |
| `target="_blank" rel="noopener noreferrer"` plus the existing sr-only `opensInNewTab` text | No warning | Same pattern as the map link and the social links. A screen-reader user should know a new tab opens |
| It disappears with the section when there are no reviews | Showing it on its own | `Reviews` already returns `null` for an empty list, and a lone link with no heading would have no context |
| Copy `reviewOnGoogle`: EN `"Review us on Google"`, EL `"Αξιολογήστε μας στο Google"` (Nikos edits) | Hard-coded text | No user-facing text in JSX |

## Out of scope

- Google reviews fetched live (the carousel stays on `data/reviews.json`).
- A review link anywhere other than Home.

## Acceptance criteria

- [ ] `site.googleReviewUrl` parses with `new URL()`, its host is `search.google.com`, its path is `/local/writereview`, and it has a non-empty `placeid` parameter.
- [ ] On `/en` and `/el`, the Reviews `<section>` contains a link with `href` = `site.googleReviewUrl`, `target="_blank"`, `rel="noopener noreferrer"`, and accessible name `"{reviewOnGoogle} {opensInNewTab}"`.
- [ ] The link has a visible focus ring.
- [ ] `reviewOnGoogle` exists in both dictionaries (parity test green).
- [ ] `ReviewsCarousel` still works with no `children` (existing carousel tests unchanged and green).
- [ ] Manual: Lighthouse on `/en` stays 99–100 with CLS 0.
- [ ] `pnpm lint`, `format:check`, `tsc --noEmit`, `test` and `build` pass.

## Dependencies

- **Spec 19:** shared test stubs (the Home page test renders `Reveal`).
- **Nikos:** the Place ID.

## Tasks

One commit per task.

1. **The URL is a real write-review URL.**
   *Failing test first:* new `lib/site.test.ts` (node) asserts the URL shape from the first acceptance criterion. **Red:** `googleReviewUrl` doesn't exist. Then add it to `site`.
2. **Reviews section shows the link.**
   *Failing test first:* in `app/[locale]/page.test.tsx`, for `it.each(["en", "el"])`, find the Reviews section by its heading (`dict.reviewsTitle`) and, within it, the link by role and name. Check `href`, `target` and `rel`. **Red.** Then add `reviewOnGoogle` to both dictionaries, add an optional `children?: ReactNode` prop to `ReviewsCarousel` rendered at the end of its container, build the link in `Reviews`, and pass `reviewOnGoogle` and `opensInNewTab` in from `Page`.
   *Watch out:* `children` passed from a Server to a Client Component must be serialisable JSX. An `<a>` with strings is fine; passing a function (e.g. an `onClick`) from the server would fail the build.
3. **Verify** (no commit): tab to the link on `/en` (focus ring), check it opens the review form, then Lighthouse.
