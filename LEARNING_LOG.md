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
2026-12-04 — Server-only env variables (`process.env`; only `NEXT_PUBLIC_` names reach the browser) — RESEND_API_KEY, CONTACT_TO_EMAIL in app/api/contact/route.ts
2026-12-04 — Lazy initialization vs import-time side effects (create the Resend client inside `POST`, so a missing key can't break `next build`) — app/api/contact/route.ts
2026-12-04 — `{ data, error }` result pattern vs exceptions (the SDK returns errors, network failures still throw, so handle both) — app/api/contact/route.ts
2026-12-04 — Plain text vs HTML body (`text` is never interpreted as markup, so no HTML injection from user input) — app/api/contact/route.ts
2026-12-04 — `from` vs `replyTo` (`from` must be a sender you control; `replyTo` lets you answer the visitor) — app/api/contact/route.ts
2026-12-04 — Safe logging (fixed strings and `error.name` only; never bodies, addresses or keys) — app/api/contact/route.ts
2026-12-04 — Status codes 500 vs 400 (server or config failure vs bad client input) — app/api/contact/route.ts
2026-12-04 — Header injection and CRLF (a line break in a header value can add headers like Bcc; reject `\r\n` in `subject`) — noNewlines regex in lib/contact-schema.ts
2026-12-04 — Consistent response shape as a client contract (`{ ok, errors }` with a `form` key for non-field errors) — formError helper in app/api/contact/route.ts
2026-12-04 — `Content-Length` check and 413 (client-declared, so a first filter, not a limit; chunked or lying clients bypass it) — app/api/contact/route.ts
2026-12-04 — Why an in-memory rate-limit counter fails on serverless (many instances each with their own memory, and memory is lost when an instance is frozen or replaced, so the count is partial and resets) — would-be limiter in app/api/contact/route.ts
2026-12-04 — Rate limiting as a shared-store problem (the counter must live outside the function, e.g. Upstash Redis with `@upstash/ratelimit` sliding window, or a host firewall rule) — known gap, not built in v1
2026-12-04 — Accepting a known gap on purpose (v1 relies on honeypot, field limits and the 16 KB body cap; upgrade trigger is a real client launch or abuse seen in the Resend dashboard) — app/api/contact/route.ts, README.md
2026-12-04 — Deployment Protection and preview URLs (Vercel Authentication returns 401 before your code runs; a bypass-for-automation secret sent in the `x-vercel-protection-bypass` header lets curl through) — preview of feature-deploy-test
2026-12-04 — Preview vs Production env vars (each variable is scoped per environment and read at build time, so tick Preview and redeploy after changing) — RESEND_API_KEY, CONTACT_TO_EMAIL in Vercel
2026-12-04 — Testing an API route without its UI (curl with `-i`, `-H`, `-d`; reading the status line first) — POST /api/contact on the preview
2026-12-04 — Server Component page + Client Component form (keep the page on the server; move only the part that needs state and events into `"use client"`) — components/contact-form.tsx, app/[locale]/contact/page.tsx
2026-12-04 — Controlled flow without controlled inputs (read values on submit with `new FormData(form)` and `Object.fromEntries`, instead of one state per field) — handleSubmit in components/contact-form.tsx
2026-12-04 — `fetch` only rejects on network failure (a 400 or 500 still resolves, so check the body's `ok` flag; wrap `response.json()` in try/catch for non-JSON replies like a 401 page) — handleSubmit
2026-12-04 — String-literal union for state (`"idle" | "sending" | "success" | "error"` makes impossible combinations unrepresentable) — Status type in components/contact-form.tsx
2026-12-04 — Disabling the submit button while sending (stops double clicks sending two emails) — `disabled={status === "sending"}`
2026-12-04 — Reading `event.currentTarget` before an `await` (it is only valid during the event handler, so store the form in a variable first) — handleSubmit
2026-12-04 — Mapping server error codes to translated text (the API returns codes, the UI owns the wording; unknown codes fall back to a generic message) — contactErrors in dictionaries/*.json, messageFor in contact-form.tsx
2026-12-04 — Accessible form errors (`aria-invalid` plus `aria-describedby` pointing at the error's id; `role="alert"` for the form-level error; `role="status"` for success) — errorProps and fieldError in components/contact-form.tsx
2026-12-04 — Honeypot input done right (off-screen with `absolute -left-[9999px]`, `tabIndex={-1}`, `autoComplete="off"`, `aria-hidden`; not `display:none`, which some bots skip) — name="website" in components/contact-form.tsx
2026-12-04 — Contrast check by hand (terracotta #A63F2A on white is about 6.2:1, above the 4.5:1 minimum) — error text colour in components/contact-form.tsx
2026-12-04 — `Record<string, string>` for JSON-typed lookups (lets you index with a runtime string; the cost is that TypeScript no longer checks the key exists, so keep a `??` fallback) — ContactFormProps.contactErrors
2026-12-04 — Preview vs Production deployments (a push to `main` deploys to production; any other branch gets its own preview URL, so test work goes on a feature branch) — feature-deploy-test
2026-12-04 — Why push the client boundary down (`"use client"` on the whole page would break `generateMetadata`, async `getDictionary`, and ship static content as client JS; only the interactive form needs it) — components/contact-form.tsx vs app/[locale]/contact/page.tsx
2026-12-04 — Props crossing the server→client boundary are serialized into the page (pass only the strings the component uses, never secrets or large objects) — ContactFormProps
2026-12-04 — Server Action vs Route Handler for forms (an action needs no hand-written fetch but still needs `useActionState` on the client for pending/error state; the Route Handler is easier to test with curl and reusable) — chose /api/contact
2026-12-04 — Reading serverless function logs (Vercel → Deployments → preview → Logs, filter by path; confirm the safe-logging strings appear only on failures) — /api/contact on the preview
2026-12-04 — Resend test sender limits (`onboarding@resend.dev` only delivers to your own address and may land in spam; a verified domain is needed before a real launch) — `from` in app/api/contact/route.ts
2026-12-04 — Production env vars are a separate checkbox from Preview (merging to `main` needs RESEND_API_KEY and CONTACT_TO_EMAIL ticked for Production) — Vercel settings, before merging the PR
2026-12-04 — End-to-end verification order (backend alone with curl first, then the UI on a real phone, then logs; narrows a failure to one layer) — Task D
2026-12-05 — Weak spot: Zod `.trim()` order — saw that checks run in chain order but missed that a whitespace-only message passes `.min(1)` if trim comes last
2026-12-05 — Weak spot: `safeParse` narrowing — spotted the inverted `if (result.success)` but didn't say it fails the type-check (`.error` and `.data` not on the narrowed type) or what happens at runtime
2026-12-05 — Weak spot: `response.json()` on a non-JSON reply (e.g. Vercel's 401 HTML page) throws; without try/catch the status stays "sending" and the form hangs; the catch in handleSubmit sets server_error
2026-12-05 — Weak spot: string-literal union — wrote `"isSending"` instead of `"sending"` (values must match exactly) and gave a vague reason; the point is impossible states (sending and error at once) can't exist
2026-12-05 — Weak spot: honeypot fake success — gave "fewer retries" as the reason; the main reason is that an error response is a signal the bot author can learn from
2026-12-05 — Weak spot: `as` on JSON — knew it does no validation but didn't say the typo ships and `price` is `undefined` at runtime (shows "undefined"/NaN or crashes)
2026-12-05 — Live regions must exist before their text changes (render the `role="status"` container always; only its children are conditional) — result region in components/contact-form.tsx
2026-12-05 — `role="status"` (polite) vs `role="alert"` (assertive, interrupts); one polite region is enough for a reply to the user's own action — components/contact-form.tsx
2026-12-05 — Disabling a focused button drops focus to `<body>` (keyboard users lose their place, so move focus on purpose afterwards) — submit button in components/contact-form.tsx
2026-12-05 — Focus management after submit (first invalid field in form order; otherwise the result message) — useEffect in components/contact-form.tsx
2026-12-05 — `useEffect` runs after React commits to the DOM (so `aria-invalid` and the error text exist before focus lands, and the screen reader reads them) — components/contact-form.tsx
2026-12-05 — `useRef` for a DOM element (a stable handle across renders; `.current` is null until mounted, hence `?.`) — resultRef in components/contact-form.tsx
2026-12-05 — `tabIndex={-1}` (focusable by script, but not a Tab stop) — result region in components/contact-form.tsx
2026-12-05 — Structural typing allows extra properties when passing a variable (so `dictionary={dict}` type-checks even though the whole dictionary gets serialized; an object literal written inline would get the excess-property check) — app/[locale]/contact/page.tsx
2026-12-05 — Measuring the RSC payload (curl the built page and grep for dictionary keys: 51,828 → 50,472 bytes, and keys like `weekdays` no longer reach the client) — /en/contact
2026-12-05 — Weak spot: default vs named imports — wrote `import { Link } from "next/link"`; `next/link` has a default export, so no braces
2026-12-05 — Weak spot: prop shape — put `privacyHref` inside the `dictionary` type instead of a sibling prop, and forgot to destructure it
2026-12-05 — Weak spot: variable vs property path — passed `contactPrivacyLink` (undefined in page.tsx; and it is link text, not a URL) instead of `` `/${locale}/privacy` ``
2026-12-05 — Weak spot: JSX attributes vs expressions — wrote `className="..."` outside a tag; attributes go inside an opening tag, `{}` holds one expression
2026-12-05 — `next/link` with a placeholder href (a real future path that 404s honestly, not `#`) and `{" "}` because JSX drops whitespace at line breaks — privacy link in components/contact-form.tsx
2026-12-05 — Arrays in JSON dictionaries rendered with `.map()` and a stable `key` (the heading) — privacy sections in app/[locale]/privacy/page.tsx
2026-12-05 — Per-page `generateMetadata` + `getLocalizedAlternates` for canonical/hreflang (layout sets none) — app/[locale]/privacy/page.tsx
2026-12-05 — `<address>` for the contact details of the page owner, `not-italic` to reset the browser default — privacy page contact section
2026-12-05 — Responsive grid steps (`md:grid-cols-2 lg:grid-cols-4`) so a 4th column doesn't squeeze tablets — components/footer.tsx
2026-12-05 — GDPR Art. 13 notice contents (legal basis, processors like hosting, right to complain to the DPA) as data, not code — dictionaries/*.json privacySections
2026-12-05 — `inert`: removes elements from Tab order and the accessibility tree; set on the page behind the open mobile menu — components/header.tsx
2026-12-05 — Client Component props are serialized into the HTML: pass only the strings used, not the whole dictionary — About in app/[locale]/page.tsx
2026-12-05 — Fixed-window rate limit in memory (Map of IP → count/reset time), and why it is per instance on serverless — app/api/contact/route.ts
2026-12-05 — Trust bytes, not headers: `request.text()` + `TextEncoder` byte length instead of `content-length` alone — app/api/contact/route.ts
2026-12-05 — `aria-label` replaces a link's content, so extra hints (new tab) must go inside the label — components/social-links.tsx
2026-12-05 — Unit testing a Zod schema with Vitest: `safeParse`, testing the error codes the client sees, `it.each` for tables of cases — lib/contact-schema.test.ts
2026-12-05 — Mutation check: break the code on purpose and confirm a test fails, so a passing test means something — contact-schema max(50) → max(51)
2026-12-05 — CI with GitHub Actions: pnpm/action-setup before setup-node, `--frozen-lockfile`, `concurrency` to cancel stale runs — .github/workflows/ci.yml
2026-12-05 — `next typegen`: Next's global types (LayoutProps) only exist after dev/build/typegen, so a clean CI checkout must generate them before `tsc` — .github/workflows/ci.yml
2026-12-05 — Weak spot: metadata alternates — thought a page without `alternates` falls back to home; it gets none. Missed that a layout has no path (only `params`), so it could only emit the home canonical and every page would claim to be the home page
2026-12-05 — Weak spot: CI clean environment — knew `tsc` fails without `.next/` but not why it worked locally (`.next/` left by dev/build, gitignored) or that steps run in order so `build` never gets to type-check
2026-12-05 — Weak spot: `.trim()` order (repeat) — confused "input passes validation" with "test passes" (the test fails, which is the point); thought the server gets spaces, but trim still runs last so it gets `""` that skipped `.min(1)`
2026-12-05 — Weak spot: `inert` + effect cleanup — could not write it: selector `body > main, body > footer` (not the header, which holds the menu), `querySelectorAll<HTMLElement>` for the `.inert` type, and a cleanup that sets it back to false or the page stays dead after closing
2026-12-05 — Weak spot: Client Component props — knew to pass less but not why: props are serialized into the RSC payload in the HTML for hydration, and structural typing lets extra properties through at runtime
2026-12-10 — In-memory rate limit vs shared store — README.md known-gap line, `app/api/contact/route.ts` — serverless instances each keep their own `Map`, so the limit is per instance and resets on restart; only Redis/Upstash gives a real global limit.
2026-12-10 — Docs must match the code — README.md — a README that says "no rate limiting" when the route has one misleads the next reader (and an interviewer) about what is actually protected.
2026-12-10 — Prettier vs ESLint — `.prettierrc.json`, `eslint.config.mjs` — Prettier only decides layout (quotes, indent, line breaks) and has no opinions on correctness; ESLint finds likely bugs, so each tool does one job and neither argues with the other.
2026-12-10 — Format check in CI — `.github/workflows/ci.yml` (`pnpm format:check`) — a style rule that only exists on one laptop erodes; failing CI on unformatted code keeps every PR diff about logic, not whitespace.
2026-12-10 — `.git-blame-ignore-revs` — repo root, listing the reformat commit — a whole-repo reformat would otherwise make `git blame` blame it for every line; listing its SHA (and `git config blame.ignoreRevsFile`) keeps blame pointing at the real author of the logic.
2026-12-10 — Separate reformat commit — git history of this PR — mixing a mass reformat with real changes makes the diff unreviewable, so the reformat is its own commit that contains zero logic changes.
2026-12-10 — Warnings that don't fail CI are useless — `package.json` (`eslint --max-warnings=0`) — a warning is only a suggestion until the exit code is non-zero; otherwise they pile up unread and the real ones hide among them.
2026-12-10 — jsx-a11y recommended rules at error — `eslint.config.mjs` — Next enables only a few a11y rules, as warnings; the full set catches missing `alt`, click-only `div`s and bad links at lint time, before a screen-reader user hits them.
2026-12-10 — ESLint flat config plugin registration — `eslint.config.mjs` — a plugin name can be registered only once, so we reuse Next's `jsx-a11y` and add just its `rules`; and pnpm only lets you `import` direct dependencies, so the plugin became an explicit devDependency.
2026-12-10 — Suppressions must be needed — honeypot input in `components/contact-form.tsx` — no rule flags it (`aria-hidden` is on the wrapper, the input has `tabIndex={-1}`), and an unneeded `eslint-disable` is itself reported as a warning, so none was added.
2026-12-10 — See a test fail first — `lib/dictionaries.test.ts`, `data/images.test.ts` — a test that has never failed may be checking nothing; breaking the input on purpose (missing key, empty value, renamed file) proves it can catch the bug it claims to.
2026-12-10 — Key-parity test over a flattened object — `lib/dictionaries.test.ts` — `flatten` turns nested JSON into `a.b.0.c` paths, so one `toEqual([])` compares every level of both locales and the failure message lists exactly which keys are missing.
2026-12-10 — Guard against a vacuous test — `data/images.test.ts` (`paths.length > 0`) — a loop over an empty list passes trivially, so the test first asserts it found something to check; otherwise a data rename could silently disable it.
2026-12-10 — Test the data casts can't check — `data/*.json` — JSON is cast with `as Event[]`, which TypeScript trusts without verifying; a runtime test is the only thing that catches a path pointing to a file that doesn't exist.
2026-12-10 — `noUncheckedIndexedAccess` — `tsconfig.json`, `proxy.ts` — without it `arr[i]` is typed as always present even when the index is out of range; with it the type is `T | undefined`, so TypeScript forces you to handle the missing case instead of crashing at runtime.
2026-12-10 — Handle `undefined`, don't assert it away — `proxy.ts` (`?? ""`) — a non-null `!` only silences the compiler and still crashes if you're wrong; a fallback keeps the type honest and picks a safe behaviour (an unknown locale gets redirected).
2026-12-10 — Nullish coalescing `??` — `proxy.ts` — unlike `||` it replaces only `null`/`undefined`, not `""` or `0`, so it can't swallow a legitimate empty value.
2026-12-10 — Remove duplication instead of documenting it — `components/footer.tsx` now uses `OpeningHoursContent` — a "change both" warning in CLAUDE.md relies on someone reading it; one component means one place to fix and the copies can't drift apart.
2026-12-10 — Compare rendered HTML before/after a refactor — built and served both versions, diffed the 8 pages with scripts and build hashes stripped — "the output is unchanged" is a claim you check with a diff, not something you assume from reading the code.
2026-12-10 — Delete unused config — `lib/i18n.ts` (`localeDetection`) — an option nothing reads is worse than none: it promises Accept-Language detection that doesn't exist, and a reader (or interviewer) will believe it.
2026-12-10 — Rules shrink to the gap the checks leave — `CLAUDE.md` — a prose rule works only if someone reads and remembers it, while lint, tests and CI fail every time; once a check exists, the rule is rewritten to name only what the check can't see (jsx-a11y validates aria, so the a11y rule now lists focus rings, contrast, missing labels and aria state).
2026-12-10 — Partly enforced is not enforced — `CLAUDE.md` §3 — `no-unused-vars` catches unused imports and locals but not unused exports or files, so deleting the whole "remove what you made unused" rule would have lost the part no check covers; it now names just exports and files.
2026-12-10 — Replace a prose rule with a test — `image-quality.test.ts` — Next 16 silently rounds an unlisted `quality` to the nearest allowed value, so the mistake compiles, builds and renders; comparing every `quality={…}` against `images.qualities` turns a "remember to" line into a CI failure, and the CLAUDE.md line was deleted.
2026-12-10 — Fail closed on what you can't check — `image-quality.test.ts` — a regex can't read a variable's value, so `quality={q}` fails the test instead of being skipped; a check that quietly ignores cases it doesn't understand gives false confidence.
2026-12-10 — Check every place a value can come from — `data/images.test.ts` — the image test only scanned `data/`, so the hero and Open Graph paths hard-coded in `app/` were unchecked: a renamed file would 404 at runtime while lint, tests and build all passed; a check covers only the sources it reads.
2026-12-10 — Resolve paths from the file, not the working directory — `data/images.test.ts`, `image-quality.test.ts` (`import.meta.dirname`) — `process.cwd()` and bare `"app"` depend on where the command was started, so running Vitest from `components/` crashed both files; `import.meta.dirname` is the folder of the file itself, so the paths are the same from anywhere.
2026-12-10 — Fail loudly on unexpected input — `lib/dictionaries.test.ts` (`flatten`) — `Object.entries(42)` returns `[]`, so a number in the JSON silently disappeared from the comparison; throwing an error that names the key and the type turns a confusing "missing key" into the real cause.
2026-12-10 — Type narrowing instead of `as` — `lib/dictionaries.test.ts` — after `typeof value !== "object" || value === null` TypeScript knows `value` is an object, so the old `value as object` cast (which hid the `null` crash) is no longer needed.
2026-12-10 — One source of truth for a rule — `CLAUDE.md` Safety — two lines about pushing could drift apart (one said "unless he asks", the other "explicit approval, every push"); keeping only the stricter one means there is nothing to contradict.
2026-12-10 — Comment what the line below does — `.prettierignore` — a comment above two patterns must describe both; the old one only explained `*.md` and mentioned a "separate rewrite" that was never true of `.claude`.
2026-12-10 — Weak spot: `.prettierignore` vs `.git-blame-ignore-revs` — mixed them up: `*.md` is in `.prettierignore` because the notes are hand-written and Prettier would rewrite them; blame-ignore is a different file that hides the reformat commit from `git blame`
2026-12-10 — Weak spot: blame-ignore details — the file holds full commit hashes, blame charges the line to the previous commit that touched it, locally it needs `blame.ignoreRevsFile`, and the reformat must be its own commit or real edits get hidden too
2026-12-10 — Weak spot: merge commit — did not define it: a commit with two parents (old main tip + branch tip) that keeps the branch's hashes; squash and rebase create new hashes, which is why a listed hash would vanish from main
2026-12-10 — Weak spot: blind spot of source-scanning tests — said "a path not in public" slips through (that is what the test catches); the gap is a path built at runtime (`` `/${name}.jpg` ``), which a regex over the source can't see
2026-12-10 — Weak spot: `?? ""` fallback — did not say where `""` goes: it is not a valid locale, so the proxy takes the redirect-to-`/en` branch that already handled unknown locales
2026-12-10 — Weak spot: approvals and deletion — thought `git branch -d` protects uncommitted changes (it only refuses unmerged commits) and missed that the real risk was an ambiguous scope plus remote deletes (`git push origin --delete`), which act outside the machine
2026-12-10 — Weak spot: CI clean environment (repeat) — could not explain why `tsc` passes locally but fails in CI: `.next/types` exists locally from dev/build, is gitignored, and is missing in a fresh checkout until `next typegen` runs
2026-12-10 — Weak spot: `typeof null` — `typeof null === "object"`, so an object check needs an explicit `value === null` guard or `Object.entries(null)` crashes with an unhelpful TypeError
2026-12-11 — String literal union (a type that allows only the listed exact strings) — `Dish.category` in `types/menu.ts`
2026-12-11 — Property access on a union type (a key must exist on every member to be read) — `dict.beers`, since `getDictionary` returns `typeof en | typeof el`
2026-12-11 — Returning `null` from a component to render nothing — `MenuSection` hides a category with no items, `app/[locale]/menu/page.tsx`
2026-12-11 — Per-file Vitest environment (a `// @vitest-environment jsdom` comment makes only that file run in a fake browser DOM) — `components/menu-preview.test.tsx`
2026-12-11 — Testing Library queries by role (`getAllByRole("heading", { level: 3 })` finds elements the way a user or screen reader sees them, not by CSS class) — `components/menu-preview.test.tsx`
2026-12-11 — Test cleanup (without `cleanup` after each test, the DOM of one render stays in the next test) — `vitest.setup.ts`
2026-12-11 — `it.each` (runs one test body once per value in a list) — `components/menu-preview.test.tsx`
2026-12-11 — Modulo with negative numbers (`%` keeps the sign of the left side, so `-1 % 5` is `-1`; add the length first to wrap backwards) — `goTo` in `components/reviews-carousel.tsx`
2026-12-11 — Functional state update (`setState((index) => …)` computes the next value from the latest state, not from a stale closure) — `goTo` in `components/reviews-carousel.tsx`
2026-12-11 — `useId` (React gives a stable unique id for `aria-labelledby` / `aria-controls`, the same on server and client) — `components/reviews-carousel.tsx`
2026-12-11 — ARIA carousel pattern (`aria-roledescription`, `aria-live="polite"`, `role="group"` slides labelled "2 of 5") — `components/reviews-carousel.tsx`
2026-12-11 — `invisible` vs `hidden` (`invisible` keeps the element's space in layout, so stacked slides don't change the height) — `components/reviews-carousel.tsx`
2026-12-11 — `user-event` vs `fireEvent` (user-event simulates the whole sequence of a real click or key press, including focus) — `components/reviews-carousel.test.tsx`
2026-12-11 — IntersectionObserver (the browser tells you when an element enters the viewport, instead of listening to scroll events) — `useReveal` in `components/reveal.tsx`
2026-12-11 — Custom hook (a function starting with `use` that bundles state + effect so a component stays small) — `useReveal` in `components/reveal.tsx`
2026-12-11 — Effect cleanup (the function an effect returns runs on unmount, so the observer can't leak) — `components/reveal.tsx`
2026-12-11 — `children` as a Server Component boundary (a Client Component receiving `children` doesn't make those children client code) — `Reveal` in `app/[locale]/page.tsx`
2026-12-11 — `matchMedia("(prefers-reduced-motion: reduce)")` (reads the user's OS setting from JS) — `components/reveal.tsx`
2026-12-11 — Tailwind `motion-safe:` variant (applies a style only when the user has not asked for less motion) — buttons in `components/*.tsx`
2026-12-11 — Faking browser APIs in tests (`vi.stubGlobal`, a fake class that records calls, `vi.spyOn(...).mockReturnValue`) — `components/reveal.test.tsx`
2026-12-11 — Tailwind v4 `translate-*` / `scale-*` set the CSS `translate` / `scale` properties, not `transform` (so `transform: none` and `transition-transform` don't affect them) — `components/reveal.tsx`
2026-12-11 — Speech-bubble tail with CSS (a rotated square whose two outer borders continue the card's border) — `components/reviews-carousel.tsx`
2026-12-11 — Decorative vs meaningful content for screen readers (`aria-hidden` on stars and dots, the rating kept as `sr-only` "5/5") — `components/reviews-carousel.tsx`
2026-12-11 — Icon-only buttons need `aria-label` (the label comes from the dictionary, so Greek works) — Prev/Next in `components/reviews-carousel.tsx`
2026-12-11 — Async Server Component tested by awaiting it: `render(await Page({ params: Promise.resolve({ locale }) }))` — `app/[locale]/about/page.test.tsx`
2026-12-11 — `generateMetadata` runs separately from the page, so each one guards the locale with `hasLocale` + `notFound()` — `app/[locale]/about/page.tsx`
2026-12-11 — `satisfies` checks a value's shape without widening its type (vs a `: Type` annotation) — `greekDishesIntro` in `data/about.ts`
2026-12-11 — `noUncheckedIndexedAccess`: `array[0]` is `T | undefined`, and Vitest doesn't type-check, so only `tsc` catches it — `components/about.test.tsx`
2026-12-11 — Testing that something is absent (`queryByText` returns `null`, `getByText` throws) — `components/about.test.tsx`
2026-12-11 — Heading outline: one `h1` per page, `h2` per section, no skipped levels — `app/[locale]/about/page.tsx`
2026-12-11 — Link vs button: navigation is a real `<a href>` (Next `Link`), found in tests by `role="link"` — Greek dishes CTA in `app/[locale]/about/page.tsx`
2026-12-11 — Red-green-refactor: write the failing test first and check it fails for the right reason (missing module, missing key, wrong `href`) — all of spec 4
2026-12-11 — Mocking a module with `vi.mock` + a mutable variable to set `usePathname()` per test — `components/header.test.tsx`
2026-12-11 — Rendering a list from one array (`pageLinks.map`) with `key={href}` so `aria-current` logic lives in one place — `components/header.tsx`
2026-12-11 — `aria-current="page"` marks the current link for screen readers; underline is the non-colour visual cue (WCAG 1.4.1) — `components/header.tsx`
2026-12-11 — Passing a Client Component only the strings it uses (`meetTheFamily` added to the `About` props) so its serialized props stay small — `components/about.tsx`, `app/[locale]/page.tsx`
2026-12-11 — `satisfies LocalizedText` on content data (checked shape without widening the type) — `aboutTeaser` in `data/about.ts`
2026-12-11 — Testing document order by collecting `getAllByRole("heading", { level: 2 })` into an array and comparing with `toEqual` — `app/[locale]/page.test.tsx`
2026-12-11 — CSS @keyframes in Tailwind v4 @theme + --animate-* tokens, motion-safe:, animation-fill-mode both — app/globals.css, app/[locale]/page.tsx
2026-12-11 — Static image import + `placeholder="blur"` (Next generates width, height and blur at build time) — app/[locale]/page.tsx
2026-12-11 — A Vite plugin with `load()` to stub image imports in Vitest — vitest.config.mts
2026-12-11 — `svh` vs `vh` units, `overflow-hidden` to clip a scaled child, `scroll-smooth` + `data-scroll-behavior` in Next 16 — page.tsx, layout.tsx
2026-12-11 — WAI-ARIA tabs pattern: `role=tablist/tab/tabpanel`, `aria-selected`, `aria-controls`/`aria-labelledby` — components/about.tsx
2026-12-11 — Roving tabindex and a `ref` callback array to move focus between tabs — components/about.tsx
2026-12-11 — `inert` + `opacity-0` panels stacked in one CSS grid cell for a crossfade with zero layout shift — components/about.tsx
2026-12-11 — `user-event` keyboard tests (`user.keyboard("{ArrowRight}")`) and `renderToString` to check server HTML — components/about.test.tsx
2026-12-11 — Tailwind named groups (`group/reveal`, `group-data-[reveal=hidden]/reveal:`) to style children from a parent's data attribute — components/reveal.tsx, components/social-links.tsx
2026-12-11 — CSS custom property per item (`--i`) with `calc(var(--i)*60ms)` for a staggered `transition-delay`; `as CSSProperties` cast — components/social-links.tsx
2026-12-11 — `it.each` to run the same test over a prop's values — components/reveal.test.tsx
2026-12-11 — Static image import (`StaticImageData`: Next gives width, height and blur placeholder at build time) — `data/dish-photos.ts`
2026-12-11 — `noUncheckedIndexedAccess` (indexing a Record may give `undefined`) and the `!` non-null assertion — `dishPhotos[item.id]!` in `components/menu-preview.tsx`
2026-12-11 — Reusing a data-keyed photo map (`dishPhotos`) in a second page; `within()` to scope a Testing Library query to one section — app/[locale]/about/page.tsx, page.test.tsx
2026-12-12 — `public/` (file is served at a URL) vs a static import from elsewhere (bundled, no stable URL) — `data/dish-photos.ts`
2026-12-12 — `object-cover` centre crop: a square photo in a 4:3 box loses top and bottom, so the subject's position matters — dish cards
2026-12-12 — `indexOf` returns `-1` when nothing is found, and `slice` accepts the result silently — image stub in `vitest.config.mts`
2026-12-12 — Test stub (a simple fake standing in for something real); "works on my machine" from machine-dependent absolute paths — `vitest.config.mts`
2026-12-12 — `next/image` `fill` + `object-cover` in an `aspect-video` box: CSS reserves the space, so no layout shift; `sizes` then tells the browser which file to pick — `components/photo-header.tsx`
2026-12-12 — WCAG contrast over a photo: worst case is white under the overlay; blend the colors, then compare relative luminance — `components/photo-header.test.tsx`
2026-12-12 — Tailwind generates only class names written out in full, never ones built at runtime — overlay stops in `components/photo-header.tsx`
2026-12-12 — Spread of a conditional object (`{...(eager && {...})}`) adds several props only when true — `components/photo-header.tsx`
2026-12-12 — Optional props to vary one component (`id?`, `photo?`) instead of a second component; a ternary picks the `h2` layout — `MenuSection` in `app/[locale]/menu/page.tsx`
2026-12-12 — URL fragment (`/menu#beers`): the browser scrolls to the element with that `id`, no JavaScript — Beers section
2026-12-12 — `aspect-[3/1]` with `object-cover` crops a 16:9 photo to a strip; arbitrary values in Tailwind — beer banner, contact header
2026-12-12 — CSS Grid two columns from a breakpoint (`md:grid-cols-2`); DOM order gives "photo first" when stacked — Our story in `app/[locale]/about/page.tsx`
2026-12-12 — A replaced element (`img`) with its own aspect ratio is not stretched by grid's default alignment, so it keeps 3:4 beside taller text — same
2026-12-12 — Testing absence with `querySelector(...)` + `toBeNull()`; comparing all `p` texts in an array to check order — about/page.test.tsx
2026-12-12 — Extracting a Client Component: the state and its event handlers move together, and only the props it reads are passed in — `components/brother-tabs.tsx`
2026-12-12 — A Server Component's props are not serialized for the browser and it ships no component JavaScript — `components/our-story-teaser.tsx`
2026-12-12 — `sizes` states the drawn width per breakpoint (`calc()`, container width) so the browser picks the right file — teaser and brother panels
2026-12-12 — `compareDocumentPosition` checks that one element comes after another in the DOM — about/page.test.tsx
2026-12-12 — `max-w-sm` + `mx-auto` caps and centres a stacked image, so a tall 4:5 photo doesn't fill a wide phone — `components/visit-us.tsx`
2026-12-12 — A responsive override: `sm:grid-cols-2 md:grid-cols-1` changes the column count twice as the screen grows — details list in `components/visit-us.tsx`
2026-12-12 — `display: block` on a `span` puts it on its own line; inline text shares a line when there is room — address in `components/visit-us.tsx`
2026-12-12 — `nextElementSibling` / `firstElementChild` to assert which text comes first inside the `dd` — components/visit-us.test.tsx
2026-12-12 — Changing a background means changing text and focus-ring colours with it (`ring-offset-*` must match the surface) — `components/visit-us.tsx`
2026-12-12 — A max-width meant for the stacked layout also applies in the grid unless a breakpoint resets it (`max-w-xs sm:max-w-none`) — `components/beer-band.tsx`
2026-12-12 — A URL fragment in a `next/link` `href` (`/menu#beers`) lands on an element `id` on another page — `components/beer-band.tsx`
2026-12-12 — A height budget checked with `document.documentElement.scrollHeight` at fixed viewport widths, against a fixed commit — spec 18 gate
2026-12-12 — Heading levels follow the outline: event titles drop from `h3` to `h4` when an `h3` sits above them — `components/events.tsx`
2026-12-12 — Faking only `Date` (`vi.useFakeTimers({ toFake: ["Date"] })` + `vi.setSystemTime`) to test date-dependent rendering — `components/events.test.tsx`
2026-12-12 — `noUncheckedIndexedAccess`: an array element's type includes `undefined`; Vitest doesn't type-check, so tests can pass while `tsc` fails — `components/events.test.tsx`
2026-12-12 — Union of string literals (a type that allows only the listed strings) — `Dish["category"]` in `types/menu.ts`
2026-12-12 — Rendering a list from a config array with `map` and `key` instead of repeating JSX — menu sections in `app/[locale]/menu/page.tsx`
2026-12-12 — `git reflog` (a local record of where HEAD has been) and `git cherry-pick -n` (apply a commit's changes without committing) — recovering the menu commit dropped by `git reset`
2026-12-12 — Vitest `setupFiles`: its `beforeEach` runs before each test file's own hooks, so a file can override a default stub — `vitest.setup.ts`, `components/reveal.test.tsx`
2026-12-12 — `vi.stubGlobal` sets a property on `globalThis`; `vi.unstubAllGlobals` removes every stub, including the setup file's — `vitest.setup.ts`
2026-12-13 — Passing server-rendered JSX as `children` to a Client Component keeps it server HTML with no extra client JS — `components/reviews.tsx`, `components/reviews-carousel.tsx`
2026-12-13 — `Record<Union, Value>` must have an entry for every member of the union, so a new flag without an icon fails `tsc` — `app/[locale]/menu/page.tsx`
2026-12-13 — A TypeScript cast (`as Dish[]`) checks nothing at runtime; a data test does — `data/menu.test.ts`
2026-12-13 — `alt=""` marks an image as decorative when visible text already says the same — menu legend
2026-12-13 — Tailwind's reset makes `img` `display: block`; `inline-block` puts it back on the text line — dietary icons
2026-12-13 — An optional prop (`band?`) lets one component render a photo for some items only — `app/[locale]/menu/page.tsx`
2026-12-13 — `git cherry-pick -n` to carry one change (the wide header) onto a branch without the rest — `feat/menu-photo-bands`
2026-12-13 — Testing data files: a test pins order, unique ids and non-empty fields that a type cast can't check — `data/menu.test.ts`
2026-12-13 — `useSyncExternalStore` (reads a value from outside React, with a separate answer for the server) for a browser-only media query without `setState` in an effect — `components/beer-cursor.tsx`
2026-12-13 — `requestAnimationFrame` (run a function before the next paint) with lerp (move a fixed share of the remaining distance) and a stop condition — `components/beer-cursor.tsx`
2026-12-13 — `pointerType` says which device sent a pointer event; `(pointer: fine)` only describes the primary one — `components/beer-cursor.tsx`
2026-12-13 — `position: fixed` is relative to the viewport, unless an ancestor has a `transform`/`translate` — `app/[locale]/layout.tsx`
2026-12-13 — `pointer-events-none` + `aria-hidden` make a decoration invisible to clicks and screen readers — `components/beer-cursor.tsx`
2026-12-13 — Fake `requestAnimationFrame` timers: step one frame, or check none are left — `components/beer-cursor.test.tsx`
2026-12-15 — `aria-hidden` on a purely decorative element (the short rule under each h2) — `app/[locale]/menu/page.tsx`
2026-12-15 — Static image import + `placeholder="blur"` reused through the existing `band` prop (data in, no new component) — `app/[locale]/menu/page.tsx`
2026-12-15 — Optional props (`intro?`, `note?`) let one component serve two shapes; a guard clause decides when it renders nothing — `app/[locale]/menu/page.tsx`
2026-12-15 — Conditional rendering with `items.length > 0 &&` so an empty list never reaches the DOM (an empty `<ul>` is read by screen readers) — `app/[locale]/menu/page.tsx`
2026-12-15 — JSON-LD (schema.org structured data in a `<script type="application/ld+json">`) so search engines read the restaurant details — `lib/restaurant-jsonld.ts`
2026-12-15 — `dangerouslySetInnerHTML` is safe here only because `<` is escaped to `<` (a value could otherwise close the script tag) — `app/[locale]/layout.tsx`
2026-12-17 — `aria-label` on a `<section>` gives it a named `region` landmark when there is no visible heading; tests find it with `getByRole("region", { name })` — `app/[locale]/about/page.tsx`
2026-12-17 — Shared presentational Server Component (`PageHero`) with optional prop (`subtitle?`) used by three pages — `components/page-hero.tsx`
2026-12-17 — Stacked overlay layers composite like one layer: alpha = 1 − (1 − a₁)(1 − a₂); used to prove 4.5:1 contrast over a worst-case white photo — `components/page-hero.test.tsx`
2026-12-17 — `fill` image + `sizes="100vw"` for a full-bleed banner; `loading="eager"` + `fetchPriority="high"` for the LCP image — `components/page-hero.tsx`
2026-12-17 — CSS-only entrance animation behind `motion-safe:` (respects prefers-reduced-motion) vs `Reveal` (JS, IntersectionObserver) — `components/page-hero.tsx`
2026-12-17 — One derived boolean (`overPhoto = isHome || hasHero`) separates "where the header floats" from "Home-only sizing" — `components/header.tsx`
2026-12-17 — CSS Grid two-column layout (`md:grid-cols-2`, `items-start` + top padding to place the text, `gap-*`) that collapses to one column on mobile — `app/[locale]/contact/page.tsx`
2026-12-17 — Two near-whites (`bg-neutral-100` section, `bg-white` card) plus border and shadow to lift a card off its background — `app/[locale]/contact/page.tsx`
2026-12-17 — Shared Tailwind class constants for repeated card/title styling; focus-ring offset must match the surface the control sits on — `app/[locale]/contact/page.tsx`
2026-12-17 — `aria-labelledby` pointing at a visible heading vs `aria-label`; thin `border-t` to separate sections — `app/[locale]/contact/page.tsx`
2026-12-17 — Finding dead code without a tool: grep each export for importers outside its own file and its test; a symbol whose only user is its own test is dead — `components/photo-header.tsx`, `components/page-hero.tsx`
2026-12-17 — `export` only what another module imports; a type used only in its own file stays local — `data/about.ts`, `lib/site.ts`
2026-12-17 — Design tokens named by role (`surface`, `ink`, `on-dark`), not by colour, so a palette swap is a one-file edit; Tailwind v4 `@theme` `--color-*` generates every colour utility — `app/globals.css`
2026-12-19 — `position: sticky` stays inside its parent; `scroll-margin-top` keeps anchor targets clear of a sticky bar — `app/[locale]/menu/page.tsx`
2026-12-19 — IntersectionObserver `rootMargin` to track the section in view — `components/menu-nav.tsx`
2026-12-19 — `scrollIntoView({ inline: "center", block: "nearest" })` scrolls only the bar sideways, not the page — `components/menu-nav.tsx`
2026-12-19 — Underline growing from the left with an `after:` pseudo-element, `origin-left` and `scale-x`; reusing `Reveal` on more pages — `components/header.tsx`, contact/menu/privacy pages
2026-12-19 — Two role tokens with the same value (`surface` and `surface-alt` both `#ffffff`) make an alternation in the code invisible on screen; change the class per section, not the shared token — `components/events.tsx`, `components/menu-preview.tsx`
2026-12-19 — `ring-offset-<colour>` must match the background behind the control, or the offset shows as a halo — `components/menu-preview.tsx`
2026-12-19 — Eyebrow label: a small uppercase, letter-spaced `<p>` above the `<h2>`, kept out of the heading so the heading text (and its accessible name) stays "Our story" — `components/our-story-teaser.tsx`
2026-12-19 — Working out `sizes` for a 1fr/1fr grid: (container − padding − gap) / 2 = (1024 − 48 − 48) / 2 = 464px when full, `calc(50vw - 3rem)` below that — `components/our-story-teaser.tsx`
2026-12-19 — Slides stacked in one grid cell (`col-start-1 row-start-1`, hidden ones `invisible`) all take the height of the tallest, so one long slide stretches every short one — `components/reviews-carousel.tsx`
2026-12-19 — `vi.mock` of a data module with a `vi.hoisted` fixture: `vi.mock` runs before the imports, so the fixture it returns must be created inside `vi.hoisted`; the test then no longer depends on real content — `components/events.test.tsx`
2026-12-19 — Visual hierarchy: emphasis by state (accent border and date only on upcoming events) instead of by section colour — `components/events.tsx`
2026-12-19 — Decorative icons get `aria-hidden="true"` next to a visible text label, so the label is read once and the icon never stands in for it — `components/visit-us.tsx`
2026-12-19 — Shared SVG attributes in one object spread into each `<svg>`, typed with `satisfies SVGProps<SVGSVGElement>` so a wrong attribute is a type error — `components/visit-us.tsx`
2026-12-30 — `Link` also accepts external URLs, but client-side navigation and prefetching only work inside the app: a plain `<a>` is enough for a lone external link, `Link` keeps one list of nav items simple — `app/[locale]/page.tsx`, `components/header.tsx`
2026-12-30 — Responsive breakpoints chosen by the longest language: Greek labels are wider than English, so a layout that fits in English can overflow in Greek — `components/header.tsx`
2026-12-30 — Contrast belongs to a colour pair, not a colour: `accent` text passes 4.5:1 on `surface-muted` but fails on `dark`, so the same label style can't be reused on every background — `app/[locale]/reservations/page.tsx`
2026-12-30 — `object-cover` never stretches a photo, it crops it: a tall narrow box forced by the text beside it (`h-full`) zooms in and cuts the sides; `h-auto w-full` keeps the photo's own ratio — `components/brother-tabs.tsx`
2026-12-30 — `aria-labelledby` pointing at a visible heading instead of a separate `aria-label`, so the region name and the text on screen can't differ — `app/[locale]/about/page.tsx`
2026-12-30 — A full-width band must sit outside the `max-w-*` container, because a child can't grow past its parent's width without tricks; the band sets the background and an inner `max-w-3xl` div limits the text — `app/[locale]/about/page.tsx`
2026-12-30 — Decorative images get `alt=""`, not a missing `alt`: empty tells screen readers to skip the image, while a missing one can make them read the file name — `app/[locale]/about/page.tsx`
2026-12-30 — Typing an optional prop with an existing union (`only?: SocialId`) means a misspelled network name fails the type-check instead of silently showing no link — `components/social-links.tsx`
2026-12-30 — `Intl.NumberFormat.formatRange` formats two numbers as one range and places the € sign and dash by locale — `app/[locale]/menu/page.tsx`
2026-12-30 — `<br />` inside one `<p>` keeps two sizes and prices as one text block, so `items-baseline` lines the first one up with the name — `app/[locale]/menu/page.tsx`
2026-12-30 — `object-position` chooses which part of a photo survives an `object-cover` crop; in `50% 33%` the second value moves the visible strip up or down — `app/[locale]/menu/page.tsx`
2026-12-30 — A catch-all route (`[...rest]`) that calls `notFound()`: an unmatched URL skips a root layout inside `[locale]`, so without it Next shows its own English 404 — `app/[locale]/[...rest]/page.tsx`
2026-12-30 — `next/root-params` reads the locale in a Server Component that gets no props, such as `not-found.tsx` — `app/[locale]/not-found.tsx`
2026-12-30 — Open Graph inheritance: if `openGraph` has no title or description, Next fills them from the page's own `title` and `description`; values set in the layout would repeat on every page — `app/[locale]/layout.tsx`
2026-12-31 — `sizes` with `object-cover`: when a photo is cropped from the sides it is drawn wider than the screen, so `sizes` must describe the drawn width (from the height, `240vh`), not `100vw` — `app/[locale]/page.tsx`
2026-12-31 — `flex-wrap` with a `shrink-0` item: without wrapping, an item that can't shrink overflows its parent; with it, the item moves to the next line — `components/events.tsx`
