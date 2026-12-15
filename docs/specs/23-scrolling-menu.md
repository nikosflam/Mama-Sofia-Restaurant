# 23 · scrolling-menu

## Goal

On desktop (`lg`, 1024px and up), the Menu page becomes two columns: a sticky photo on the left, the menu items scrolling on the right. The photo crossfades when the visitor scrolls from the beer-and-drinks part of the menu into the food part. On mobile there's no sticky column. Each group instead starts with its photo as a banner above its first heading.

## Groups and photos

| Group wrapper id | Sections | Photo | Mobile banner alt |
|---|---|---|---|
| `group-drinks` | Beers (`#beers`), Drinks | `craft-beer-lineup.jpg` (2000×1125) | `photoAlt.beerBanner` (exists) |
| `group-food` | Appetizers, Dishes, Burgers, Pizza, Salads, Kids, Sweets | `clay-pot-dish.jpg` (1200×1200) | `photoAlt.foodBanner` (new: Claude drafts after looking at the photo, Nikos edits the Greek) |

## Decisions

| Decision | Rejected alternative | Why |
|---|---|---|
| Two groups. Spec 26's cocktails sit in Drinks, so they stay in `group-drinks` under the craft-beer photo; a third group comes when there is a cocktail photo | Three groups with `wine-bottles.jpg` | There is no cocktail photo in the repo, and a wine photo would advertise wine the menu doesn't serve (spec 12 parked it for that reason) |
| Food uses `clay-pot-dish.jpg`, not the table photo | `food-spread-pizza.jpg` (the brief's "menu-header-table") | The table photo is already the page header just above. It would show twice in a row on mobile and beside itself on desktop |
| One photo per group at both breakpoints: a 3:1 banner on mobile, a 4:5 sticky box on desktop, `object-position` set by eye | Different crops or files per breakpoint | One file per group to explain and maintain. `object-cover` plus a position class handles both shapes |
| **Mobile banner is a plain image above a normal `h2`** (`lg:hidden` on the image). This replaces spec 13's `h2`-on-photo for Beers | Two `h2`s hidden per breakpoint; a responsive variant of `PhotoHeader` | One `h2` per section with no tricks. `loading="lazy"` images inside `display: none` aren't downloaded, so desktop pays nothing for them. The cost is spec 13's look on mobile (heading no longer on the photo), accepted in the grilling. `PhotoHeader` stays for the page header only |
| Layout from `lg`: page `max-w-3xl lg:max-w-6xl`; the groups sit in `lg:grid lg:grid-cols-[2fr_3fr] lg:gap-8`, photo column left | Splitting from `md` (768px); photo on the right | At 768px a split leaves about 400px for dish names and prices. Left matches Visit Us (`2fr_3fr`, image left) |
| The legend from spec 22 stays above the grid, full width | Inside the items column | DOM order unchanged, so spec 22's order test still holds |
| Page header becomes full width with `aspect-video lg:aspect-[3/1]` | Keeping it in a 3xl column above a 6xl grid; 16:9 at full width | Narrow header over a wide grid looks unaligned. 16:9 at 1104px is 621px tall, a second hero |
| `PhotoHeader` gets an optional `sizes` prop; the default stays today's value | Changing the hard-coded value | The Menu header's width changes at `lg`, so its `sizes` must too, or the LCP image is served at 720px into a 1104px box. Contact keeps the default and doesn't change. Menu header `sizes`: `(min-width: 1152px) 1104px, (min-width: 1024px) calc(100vw - 3rem), (min-width: 768px) 720px, (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)` |
| New Client Component `components/menu-photo-column.tsx`. Props: `groups: { id: string; image: StaticImageData }[]`. It contains a private hook `useActiveSection(ids)` (not exported, like `useReveal`). The items and sections stay server-rendered | Making the whole menu a Client Component; reusing `useReveal` | Only the active photo needs state, so only the photo column ships JS. `useReveal` fires once and disconnects; this hook keeps watching. Static image imports are plain objects, so they can cross the server→client boundary as props |
| One `IntersectionObserver` on the two group wrappers, `rootMargin: "-50% 0px -50% 0px"`. The active group is the one crossing the middle line of the viewport. Only `isIntersecting` entries change the state | Scroll listener + `getBoundingClientRect`; observing every section | The observer runs off the main thread's scroll path (no scroll handler, no layout reads per frame, good for INP). Two wrappers are enough for two photos. Above the first group or below the last, nothing crosses the line, so the last active photo stays |
| Initial state: the first group, also in the server HTML | Nothing active until the observer reports | No empty box or flash before hydration. On `/menu#beers` the first callback confirms it; on a deeper hash it corrects it within a frame |
| Both images are stacked absolutely in the sticky box. Each has `data-active` when active and `opacity-0 data-[active]:opacity-100 transition-opacity duration-500 motion-reduce:transition-none` | Swapping `src`; a JS animation | Stacked images crossfade with CSS only. Both are already loaded, so there's no flash on switch. A data attribute (as in `Reveal`) is easy to test. Reduced motion gets an instant swap |
| The photo column is `aria-hidden="true"` and its images have `alt=""` | Alt text on the sticky images | On desktop it repeats the mobile banners, which carry the alt text, so here it's decoration. Otherwise a screen reader would read both stacked images, including the invisible one |
| Sticky box: `sticky top-8 aspect-[4/5]`, in a column `hidden lg:block`. Image `sizes`: `(min-width: 1152px) 429px, calc((100vw - 5rem) * 0.4)` | — | 429px = two fifths of (1104px − 32px gap). `hidden` below `lg` means the lazy images aren't fetched on mobile |
| Category nav: out of scope | Building one here | It doesn't exist. The "jump" case that does exist is `/menu#beers` from the Home beer band. A sticky category nav would be its own PR |

## Out of scope

- A category nav.
- A third (cocktail) photo group: waits for a cocktail photo.
- Any change to the dish rows or the legend (spec 22).
- Contact's `PhotoHeader` (keeps the default `sizes` and aspect).

## Acceptance criteria

- [ ] `#group-drinks` contains `section#beers` and the Drinks section. `#group-food` contains Appetizers through Sweets, in today's order.
- [ ] Below `lg`: each group's first section shows its photo (3:1, with alt) **above** a plain `h2`. No sticky column is visible, and its images aren't downloaded (Network tab at 375px).
- [ ] At `lg` and up: the banners are hidden (and not downloaded at 1440px). The photo column stays in view while the items scroll, and the photo switches from beer to food when the Appetizers section crosses the middle of the viewport, and back when scrolling up.
- [ ] Arriving at `/en/menu#beers` from the Home beer band, jumping to `#beers` within the page, and using back/forward all show the right photo.
- [ ] With reduced motion on (DevTools rendering emulation), the photo swaps without a fade.
- [ ] The photo column is `aria-hidden` with `alt=""` images. Every section still has exactly one `h2`.
- [ ] The Menu header is `aspect-video` below `lg` and 3:1 from `lg`, with the new `sizes`. Contact's header `sizes` is unchanged.
- [ ] Spec 12, 13 and 22 tests are still green (adjusted where this spec changes the Beers banner markup).
- [ ] `photoAlt.foodBanner` exists in both dictionaries (parity test green).
- [ ] Manual: Lighthouse mobile and desktop on `/en/menu` and `/el/menu` is 99–100 with CLS 0, and LCP is still the header photo. Scores go in the PR's Evidence section.
- [ ] `INTERVIEW_NOTES.md` has the decisions (IntersectionObserver over a scroll listener; the spec 13 look reversed) and the tradeoff (no category nav).
- [ ] `pnpm lint`, `format:check`, `tsc --noEmit`, `test` and `build` pass.

## Dependencies

- **Spec 19:** shared default stubs (this PR's component test overrides the observer with its own fake).
- **Spec 22:** dish rows and legend are final before this PR moves them.

## Tasks

One commit per task.

1. **`PhotoHeader` takes `sizes`; the Menu header goes full width at `lg`.**
   *Failing test first:* in `app/[locale]/menu/page.test.tsx`, the header `img` has the new Menu `sizes`. In `app/[locale]/contact/page.test.tsx`, the Contact header `img` still has today's `sizes`. **Red** for Menu. Then add the optional prop (default = today's value), pass the Menu value and `aspectClassName="aspect-video lg:aspect-[3/1]"`, and widen the page container.
2. **Sections are grouped; banners sit above plain headings.**
   *Failing test first:* for `it.each(["en", "el"])`: `#group-drinks` contains the Beers and Drinks `h2`s, `#group-food` contains the other seven in order, the Appetizers section contains an `img` with `alt` = `dict.photoAlt.foodBanner`, and in Beers and Appetizers the `h2` is not inside the element that holds the `img`. **Red.** Then add `photoAlt.foodBanner` (look at the photo first), move `photo` from sections to groups, render the group wrappers, and replace the `PhotoHeader` in `MenuSection` with an `lg:hidden` 3:1 image above the `h2`. Update the spec 13 assertions that relied on the `h2` being on the photo.
3. **`MenuPhotoColumn` tracks the active group.**
   *Failing test first:* new `components/menu-photo-column.test.tsx` (jsdom) with its own recording `IntersectionObserver` fake (same pattern as `reveal.test.tsx`). Render two `div`s with the group ids plus the component. Assert: (a) the first image has `data-active` on render; (b) the observer was created with `rootMargin: "-50% 0px -50% 0px"` and observes both wrappers; (c) firing an intersecting entry for `group-food` moves `data-active` to the food image; (d) a non-intersecting entry changes nothing; (e) unmounting disconnects. **Red:** no component. Then build it.
   *Watch out:* if `ids` is a new array on every render, the effect re-runs after every state change and re-creates the observer. Derive `ids` with `useMemo` from the `groups` prop (stable, since it comes from a Server Component), and depend on that.
4. **The page renders the two-column layout.**
   *Failing test first:* the Menu page contains an `aria-hidden="true"` element holding two `img`s with `alt=""`, after the legend and before `#group-drinks` in DOM order. **Red.** Then add the grid and render `<MenuPhotoColumn groups={…} />` in the left column.
   *Watch out:* `position: sticky` silently stops working if any ancestor has `overflow: hidden` (or `auto`), and when the sticky element's parent is only as tall as the element. The grid cell stretches to the items column's height by default; don't add `items-start` to the grid.
5. **Verify** (no commit): 375, 1024 and 1440px (sticky, crossfade point, `object-position`), `#beers` from Home, back/forward, reduced motion, the Network tab at 375 and 1440px, then Lighthouse. Add the `INTERVIEW_NOTES.md` and `LEARNING_LOG.md` lines.
