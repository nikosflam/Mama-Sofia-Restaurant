# Learning log

2026-11-30 — LCP (Largest Contentful Paint) — Home hero, `app/[locale]/page.tsx`
2026-11-30 — `fetchPriority="high"` and `loading="eager"` instead of deprecated `priority` — hero `Image`
2026-11-30 — Image `quality` and the `images.qualities` allowlist — hero `Image`, `next.config.ts`
2026-11-30 — `sizes` and `srcset`, and how `object-cover` can draw an image wider than the screen — hero `Image`
2026-11-30 — `next/image` optimization (resized WebP copies made from the source file) — why the hero JPEG was left unchanged
2026-11-30 — AVIF with WebP fallback, chosen from the `Accept` header (content negotiation) — `images.formats` in `next.config.ts`
2026-11-30 — Font preloading and bandwidth competition with the LCP image — `subsets: ["latin"]` in `app/[locale]/layout.tsx`
2026-11-30 — Font subsetting and `unicode-range` (a font file is fetched only when matching characters need it) — Greek fonts without a preload
2026-12-01 — Type cast (`as`) vs `satisfies` (trusting a type vs checking a value against it) — JSON in `data/`, `data/about.ts`
2026-12-01 — Claude Code project skills (instructions loaded only when needed) — `.claude/skills/`
2026-12-01 — Vim swap file (recovery copy of a file being edited) — `.CLAUDE.md.swp`
2026-12-01 — Lossy recompression and encoder efficiency (re-saving a JPEG can lose quality and even grow the file) — event posters, hero left unchanged
2026-12-01 — Source image size vs delivered size (`next/image` serves its own resized copy) — images in `public/`
2026-12-01 — Case-sensitive file paths and `git mv` (macOS usually ignores case, Linux doesn't) — photo renames in `public/`
2026-12-01 — Back/forward cache and `Cache-Control: no-store` — Lighthouse check of `/en` response headers
2026-12-01 — HTTP/1.1 vs HTTP/2 (HTTP/2 sends many requests over one connection) — local `next start`
2026-12-01 — Render-blocking CSS (the browser waits for it before painting) — Lighthouse check of the stylesheet
2026-12-01 — Metadata inheritance and shallow merging (a page inherits layout fields it doesn't set) — `alternates` moved from `app/[locale]/layout.tsx` to Home
2026-12-01 — Canonical and `hreflang` (the preferred URL of a page, and its other-language versions) — Home, Menu, Contact
2026-12-01 — `generateMetadata` (Next reads a page's exported function; a bare module-level call is discarded) — `app/[locale]/page.tsx`
2026-12-01 — Homoglyphs (characters that look the same but have different Unicode code points) — Greek heroTitle in `dictionaries/el.json`
2026-12-01 — Static vs dynamic rendering and `generateStaticParams` (HTML built at build time vs on each request) — why the `[locale]` routes build as ƒ
2026-12-01 — Weak spot: shallow metadata merging and canonical — didn't explain inheritance by top-level key, or that a wrong canonical marks a page as a duplicate
2026-12-01 — Weak spot: `images.qualities` allowlist — didn't know the closest allowed value is used, why the list exists, or the fix
2026-12-01 — Weak spot: type guards and narrowing — didn't see that removing the `hasLocale` check fails the type-check
2026-12-01 — Weak spot: `as` vs `satisfies` — thought a misspelled required field could be fine; missed that `as` does no runtime validation
2026-12-01 — Weak spot: case-sensitive paths and `git mv` — didn't explain case sensitivity or why Git can miss a case-only rename
2026-12-02 — Zod object schema and `z.infer` (schema as single source of truth for the type) — lib/contact-schema.ts
2026-12-02 — Zod check order: `.trim()` must come before `.min()`/`.max()` because checks run in chain order — lib/contact-schema.ts
2026-12-02 — `.optional().transform()` and input vs output types (empty string becomes `undefined`) — phone/subject in lib/contact-schema.ts
2026-12-02 — `.pipe()` to feed a trimmed string into `z.email()` — email in lib/contact-schema.ts
2026-12-02 — Error codes instead of sentences, so text stays in the dictionaries — lib/contact-schema.ts
2026-12-02 — Honeypot field (`max(0)`) as bot detection — website in lib/contact-schema.ts
2026-12-04 — Route Handler (an exported function named after the HTTP method, e.g. `POST`, answers requests; other methods get 405) — app/api/contact/route.ts
2026-12-04 — `safeParse` and discriminated unions (`success` true/false narrows the type so `result.error` is safe to read) — app/api/contact/route.ts
2026-12-04 — `unknown` vs `any` (`unknown` forces a check before use; `let body: unknown` is a type, not the value `unknown`) — app/api/contact/route.ts
2026-12-04 — `try/catch` scope and `await request.json()` (declare with `let` outside the block; it returns a Promise and throws on bad JSON) — app/api/contact/route.ts
2026-12-04 — Honeypot fake success (return 200 to a bot so it gets no signal to adapt) and HTTP status codes 200 vs 201 vs 400 — app/api/contact/route.ts
2026-12-04 — Weak spot: `let body = unknown` (imported Zod's `unknown` value instead of typing the variable) and brace/scope errors in the first draft
