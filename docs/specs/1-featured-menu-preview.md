# 1 · featured-menu-preview

## Goal

Lock in, with a test, that the Home menu preview shows exactly the menu items marked `featured: true`. The feature itself already ships: `featured?: boolean` on `Dish` (`types/menu.ts`) and the filter in `components/menu-preview.tsx`. This PR also sets up component testing (jsdom + Testing Library), which specs 2 and 3 need.

## Decisions

| Decision | Rejected alternative | Why |
|---|---|---|
| "Featured" is a flag on the menu item | A separate "featured" category or list | One source of truth: an item's name, price and featured state live in one record and can't drift apart |
| Component tests with `jsdom`, `@testing-library/react` and `@testing-library/dom` (a required peer dependency of the first) | Only testing plain functions in node; Playwright | Carousel and motion behavior (keys, `aria-*`, DOM attributes) can't be tested without a DOM; Playwright is heavier (browser download, CI change, slow runs) |
| The test-tooling setup ships in this PR, with this test as its first real user | A setup-only PR 0 | A setup with no real test proves nothing |
| jsdom is switched on per file with a `// @vitest-environment jsdom` comment at the top | `environment: "jsdom"` for every test | The existing data and source-scan tests stay in fast node; each file says which environment it needs |
| `@/` imports resolve through Vite 8's built-in `resolve.tsconfigPaths: true` | The `vite-tsconfig-paths` plugin; a hand-written `resolve.alias` | No new dependency, and no second copy of the `paths` mapping from `tsconfig.json` |
| `@testing-library/user-event` is added in spec 2, not here | Adding it now | Nothing in this PR types or clicks, so don't add it before something needs it |
| No `@testing-library/jest-dom` | Its matchers (`toBeInTheDocument`) | Plain `expect` on text and attributes is enough; one dependency fewer |
| One assertion: the `h3` texts in the preview **equal** the featured names, in order | Separate "featured shown" and "non-featured hidden" tests | Exact list equality covers both directions in one check |

## Out of scope

- A "no featured items, so nothing renders" test (it would need mocked JSON for a case the real data never hits).
- Any change to `MenuPreview` or `menu.json`.
- Photos: no menu item has a `photo`, so `next/image` doesn't render here.

## Acceptance criteria

- [ ] `components/menu-preview.test.tsx` renders `MenuPreview` for `en` and `el` and checks that the item headings equal the names (in that locale) of the `featured: true` items in `data/menu.json`, in data order.
- [ ] Temporarily changing the filter in `menu-preview.tsx` to `() => true` makes the test fail (mutation check, not committed).
- [ ] The existing node tests still run in node and pass.
- [ ] `pnpm lint`, `format:check`, `tsc --noEmit`, `test` and `build` pass locally and in CI.
- [ ] `CLAUDE.md` describes `*.test.tsx` and the jsdom comment.

## Dependencies

None. (It doesn't depend on PR #37: whatever `menu.json` contains, the expected list comes from the data.)

## Tasks

One commit per task. Ask before installing dependencies (project rule).

1. **Set up component testing and the preview test.**
   - *Failing test first:* write `components/menu-preview.test.tsx` with the jsdom comment, `it.each(["en", "el"])`, rendering `<MenuPreview locale dictionary />` and comparing `getAllByRole("heading", { level: 3 })` texts with `menu.filter(i => i.featured).map(i => i.name[locale])`. Run `pnpm test`: **red**, because `@testing-library/react` can't be found and the `@/` imports don't resolve.
   - *Make it pass:* `pnpm add -D jsdom @testing-library/react @testing-library/dom`; add `vitest.config.ts` with `resolve: { tsconfigPaths: true }` and a `setupFiles` entry that runs Testing Library's `cleanup` after each test (Vitest has no globals here, so it doesn't clean up automatically, and the `el` render would otherwise find the `en` headings too). **Green.**
   - *Watch out:* if `next/link` complains about a missing router outside Next, mock `next/link` as a plain `<a>` in this test file.
2. **Prove the test can fail** (no commit). The behavior already exists, so step 1 couldn't fail for the right reason. Change the filter to `() => true`, see the test go red with the non-featured names in the diff, then revert.
3. **Document the new test type.** In `CLAUDE.md`'s Commands section, say that component tests are `*.test.tsx` next to the component and start with `// @vitest-environment jsdom`. No test (docs only).
