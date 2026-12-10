# Interview notes

Raw material for mock interviews: the reasoning that the code and git history don't keep.
One line per entry, newest at the bottom:

`date — type — what — why / how found / how to remove it — where`

- **decision**: what was chosen, the alternative rejected, and why.
- **bug**: the symptom, how it was found, and the fix.
- **tradeoff**: a known limit, and how it would be removed.

---

2026-11-06 — decision — the locale is the first URL segment (`/en`, `/el`); `proxy.ts` redirects bare paths to `/en`, and unknown locales get `notFound()` — each language has its own URL, which is what canonical and `hreflang` need — proxy.ts, app/[locale]/
2026-11-06 — decision — the language switch keeps the current path (`/en/menu` → `/el/menu`) — switching language shouldn't send the visitor back to the home page — components/header.tsx (`getLanguageHref`)
2026-11-06 — tradeoff — `proxy.ts` always redirects to `/en` and ignores `Accept-Language`, although `lib/i18n.ts` says `localeDetection: true` — Greek visitors land on English first; remove by reading `Accept-Language` in the proxy — proxy.ts, lib/i18n.ts
2026-11-07 — bug — `fr` was listed in `lib/i18n.ts` with no dictionary — the proxy let `/fr` through but `hasLocale` rejected it, so it 404'd; removed the locale — lib/i18n.ts (a8b15aa)
2026-11-11 — decision — replaced Geist with EB Garamond (headings) and Inter (body), both with Greek glyphs — a Latin-only font falls back to a system font for Greek, so the two languages looked different — app/[locale]/layout.tsx (e8a306c)
2026-11-27 — decision — "today" for the event split is computed in `Europe/Athens`, and date-only strings are formatted in UTC — the server may run in another timezone, and formatting `2026-12-25` in local time can shift it by a day — components/events.tsx
2026-11-30 — decision — hero uses `loading="eager"` + `fetchPriority="high"` instead of the deprecated `priority`, with `quality={60}` listed in `images.qualities` — the hero is the LCP element; Next rejects quality values not on the allowlist — app/[locale]/page.tsx, next.config.ts
2026-11-30 — decision — only the Latin font subset is preloaded; Greek glyphs load on demand through `unicode-range` — preloaded fonts compete for bandwidth with the LCP image — app/[locale]/layout.tsx
2026-11-30 — decision — source JPEGs left as they are; `next/image` serves resized AVIF/WebP copies — re-saving a JPEG is lossy and can even make it bigger, and the browser receives the optimized copy anyway — public/, next.config.ts
2026-12-01 — bug — every page's canonical pointed to the home page — `alternates` with path `""` was set in the layout and inherited by Menu and Contact (shallow metadata merge); found in the quality pass, fixed by moving it into each page's `generateMetadata` — app/[locale]/layout.tsx (7a6fe7c)
2026-12-01 — bug — the Greek hero title started with a Latin "K" (a homoglyph) — looks identical but is a different character, so search and screen readers treat the word differently; found in the quality pass, fixed in el.json — dictionaries/el.json (7a6fe7c)
2026-12-01 — bug (latent) — image files with capital letters (`Dimitris.jpg`) — macOS ignores case but Linux servers don't, so a case mismatch only 404s in production; renamed to lowercase with `git mv`, because Git on macOS can miss a case-only rename — public/ (f915f92)
2026-12-01 — decision — `[locale]` pages stay dynamic; hourly ISR (to restore the back/forward cache) was proposed and rejected by Nikos — a cached page could list a finished event as upcoming; cost: responses are `Cache-Control: no-store`, so browsers skip the back/forward cache — app/[locale]/
2026-12-01 — tradeoff — `data/*.json` is cast with `as Dish[]` / `as Event[]`, which checks nothing at runtime — a typo in a field ships and renders `undefined`; `data/about.ts` uses `satisfies` instead; remove by validating the JSON with Zod — data/, types/
2026-12-02 — decision — the schema returns error codes (`"too_long"`), not sentences — the UI maps codes to dictionary text, so validation stays language-neutral and both languages' messages live in the dictionaries — lib/contact-schema.ts
2026-12-02 — decision — the TypeScript type comes from the schema with `z.infer` — one source of truth, so the type and the runtime validation can't drift apart — lib/contact-schema.ts
2026-12-04 — decision — a Route Handler (`/api/contact`) instead of a Server Action — testable on its own with curl and reusable; an action would still need `useActionState` for pending and error state — app/api/contact/route.ts
2026-12-04 — decision — the Resend client is created inside `POST`, not at import time — the constructor throws without a key, which would break `next build` where secrets aren't set — app/api/contact/route.ts
2026-12-04 — decision — the email is plain `text`, never HTML, and the visitor's address goes in `replyTo`, not `from` — no HTML injection from user input; `from` must be a sender you control — app/api/contact/route.ts
2026-12-04 — decision — logs contain only fixed strings and `error.name` — never message bodies, addresses or keys, so the logs hold no personal data — app/api/contact/route.ts
2026-12-04 — decision — the honeypot returns a fake success, and the field sits off-screen rather than `display: none` — an error would tell the bot author the trap exists; some bots skip fields that are hidden — app/api/contact/route.ts, components/contact-form.tsx
2026-12-04 — decision — secrets only in server-side `process.env`, set separately for Vercel Preview and Production, never `NEXT_PUBLIC_` — `NEXT_PUBLIC_` values are inlined into the browser bundle — app/api/contact/route.ts, Vercel settings
2026-12-04 — bug — the API returned three different shapes (`{ error }`, `{ errors }`, `{ ok: false }`) — the client had to guess; unified to `{ ok, errors? }` with a `form` key for errors not tied to a field — app/api/contact/route.ts (148bba3)
2026-12-04 — bug — the Vercel preview answered the API with a 401 HTML page before the route ran — Deployment Protection, found testing with curl; a bypass header let automated tests through. The client lesson: `response.json()` throws on HTML, so `handleSubmit` catches it and shows `server_error` instead of hanging on "sending" — components/contact-form.tsx
2026-12-04 — decision — rate limiting left out of v1 as a documented gap (README) — an in-memory counter is unreliable on serverless; v1 relied on the honeypot, field limits and the 16 KB cap. On 2026-12-05 a per-instance in-memory limiter was added anyway as a partial guard — README.md, app/api/contact/route.ts
2026-12-04 — decision — the form reads its values with `new FormData(form)` on submit instead of one `useState` per field, and the status is a string-literal union (`idle | sending | success | error`) — less code, and impossible states such as "sending and error" can't exist — components/contact-form.tsx
2026-12-05 — decision — the result region (`role="status"`) is always rendered and only its text changes; after submit, focus moves to the first invalid field, otherwise to the result — screen readers only announce changes inside a live region that already exists; the disabled submit button would otherwise drop focus to `<body>` — components/contact-form.tsx
2026-12-05 — tradeoff — the locale list is repeated in about 7 places (proxy, dictionaries, header, metadata, types, currency, Open Graph) — adding a language means finding them all; remove by deriving them from one `locales` constant — see CLAUDE.md "The locale list is repeated"
2026-12-05 — tradeoff — `Footer` has its own copy of the opening-hours rendering instead of using `OpeningHoursContent` — a change must be made twice; remove by reusing the component — components/footer.tsx
2026-12-05 — decision — each page calls `getLocalizedAlternates` itself — a layout gets only `params`, not the path, so it could only emit the home canonical and every page would claim to be the home page — app/[locale]/*/page.tsx
2026-12-05 — decision — privacy text as a `privacySections` list in the dictionaries, rendered with `.map()` — adding a section is a JSON edit, not a code change; rejected one key per heading/body — app/[locale]/privacy/page.tsx
2026-12-05 — decision — Client Components get only the strings they use (`About` gets 2, not the whole dictionary) — props are serialized into the HTML for hydration; TypeScript doesn't strip extra properties — app/[locale]/page.tsx
2026-12-05 — decision — `inert` on the page behind the open mobile menu, rejected a hand-written focus trap — `inert` removes elements from Tab order and screen readers in a few lines; a trap is easy to get wrong — components/header.tsx
2026-12-05 — decision — new-tab hint inside `aria-label` for icon-only links, `sr-only` span for text links — `aria-label` replaces the link's content, so a span inside it is never read — components/social-links.tsx
2026-12-05 — decision — contact size cap counts real bytes (`TextEncoder`) after reading, keeps `content-length` only as a fast first filter — the header is client-declared and absent on chunked uploads; `.length` counts characters, and Greek letters are 2 bytes — app/api/contact/route.ts
2026-12-05 — decision — schema tests assert the route's "first error per field" codes, rejected snapshot tests — snapshots would freeze Zod's error format and break on upgrades — lib/contact-schema.test.ts
2026-12-05 — decision — CI runs `next typegen` before `tsc`, rejected moving `tsc` after `build` — fails fast on type errors without a full build; recommended by the Next docs — .github/workflows/ci.yml
2026-12-05 — decision — skip link removed by choice (Nikos) — header has about 5 links, so the cost to keyboard users is small; it reopens a WCAG 2.4.1 gap if a reviewer asks — app/[locale]/layout.tsx
2026-12-05 — bug — `tsc` failed in CI with `LayoutProps` undefined but passed locally — found by running the CI steps on a fresh clone: `.next/` existed locally but is gitignored; fixed with `next typegen` — .github/workflows/ci.yml
2026-12-05 — bug — a body sent in chunks skipped the 16 KB cap — found in the v1 audit: no `content-length` header, so `Number(null)` = 0 passed; fixed by counting bytes read, verified with a 20 KB chunked request → 413 — app/api/contact/route.ts
2026-12-05 — bug — `.env.example` was never committed — found with `git check-ignore`: the `.env*` glob also matched it; fixed with `!.env.example` — .gitignore
2026-12-05 — bug — content: the Christmas event's text didn't match its poster (a "resting until November" teaser), and the EN and EL menus described different dishes — found in the v1 audit by reading data against image alt text — data/events.json, data/menu.json
2026-12-05 — tradeoff — contact rate limit (5 per 10 min per IP) is in memory, so per server instance and reset on restart — stops one client flooding, not a distributed attack; remove with a shared store (e.g. Upstash Redis) — app/api/contact/route.ts
2026-12-05 — tradeoff — `request.text()` reads the whole body before the byte check — Vercel caps bodies at 4.5 MB first; remove with a stream reader that stops at the limit — app/api/contact/route.ts
2026-12-05 — tradeoff — Resend test sender only delivers to the Resend account's own email — remove by verifying a domain and sending from it — app/api/contact/route.ts
2026-12-05 — tradeoff — all `[locale]` routes render per request, rejected ISR — keeps the upcoming/past event split and footer year correct without revalidation; costs some speed — app/[locale]/
2026-12-05 — tradeoff — Lighthouse 100s were measured on localhost — no network delay, so performance is flattered; remove by measuring the deployed site — (process)
2026-12-10 — decision — Prettier config is only `semi`, `singleQuote:false`, `tabWidth:2` (the rest are defaults); `*.md`, lockfile and `.claude/` are in `.prettierignore` — rejected formatting Markdown, because the notes are hand-written and CLAUDE.md is rewritten separately; reformat done as its own commit so `.git-blame-ignore-revs` can hide it — .prettierrc.json, .prettierignore
