# 7 · hero

## Goal

Make the Home hero full screen from `lg` up, with a bigger title, a terracotta accent bar, two buttons (View menu, Contact), a scroll-down cue and a gentle load motion. Add smooth scrolling for in-page anchors. Keep Lighthouse at 99–100 with CLS 0: the photo is the LCP element and must never start transparent.

## Decisions

| Decision | Rejected alternative | Why |
|---|---|---|
| Height: `lg:min-h-[100svh]`; below `lg` the current `min-h-[320px] sm:min-h-[420px]` stays | Full screen at every size; `md` | The photo is a 1536×573 panorama. On portrait screens `object-cover` would show only a narrow slice. `svh` (not `vh`) doesn't jump when the mobile URL bar hides |
| Photo via a **static import** with `placeholder="blur"` | A string `src` plus a hand-made `blurDataURL` | Next generates width, height and the blur at build time; a missing file breaks the build |
| Title: same `heroTitle`, left-aligned at the bottom, larger from `lg` (`clamp` up to about 4.5rem), `text-balance`, `max-w-3xl`, a short terracotta bar under it | Centered title; a new tagline | Decided in the grilling. The bar matches the accent under the reviews heading. `text-balance` avoids one lonely word on the last line |
| Second button: reuses the `contact` key, outline style (`border-sand text-sand hover:bg-sand/10`) and the same `motion-safe:` hover/press as the primary | A new `heroContactCta` key; a second filled button | One label for Contact everywhere; outline makes the menu the clear first action |
| Gradients: keep the existing top (behind the header) and bottom (behind the text) overlays | A new full-image overlay | They're already there; this spec only verifies 4.5:1 for the text at `lg` sizes |
| Load motion in CSS: `@keyframes` declared in `@theme` as `--animate-hero-zoom` (photo `scale: 1.05 → 1`, 1.2s ease-out) and `--animate-fade-up` (`opacity: 0; translate: 0 1rem` → visible, 600ms ease-out), always behind `motion-safe:` | JS-driven animation; animating the photo's opacity | Runs on first paint without JS. The photo's opacity is always 1, so LCP isn't delayed. `scale`/`translate` don't trigger layout |
| Stagger: title + bar at 150ms, buttons at 300ms, cue at 450ms (`[animation-delay:…]`), `animation-fill-mode: both` | No delay | `both` keeps the `from` state during the delay; without it the text would show, vanish, then fade in |
| Hero section gets `overflow-hidden` | Nothing | At `scale: 1.05` the photo is bigger than the section for 1.2s; without clipping it pokes out and can cause a horizontal scrollbar |
| Scroll cue: a chevron `<a href="#about">` named by a new `scrollToAbout` key, 44×44, `hidden lg:flex`, bottom center, no looping animation | A bouncing arrow; showing it on mobile | Below `lg` the hero isn't full screen, so there's nothing to cue. An endless bounce distracts and fails "motion that can be paused" |
| Smooth scroll: `motion-safe:scroll-smooth` and `data-scroll-behavior="smooth"` on `<html>` in the layout | `scroll-behavior: smooth` always | Under reduced motion anchors jump. Next 16 needs the data attribute to keep route changes instant (`node_modules/next/dist/docs/01-app/02-guides/upgrading/version-16.md`) |
| The motion guard test also flags `animate-*` utilities without `motion-safe:` | Trusting review | Same rule as spec 3's hover/press guard, now covering keyframe animations |
| Vitest resolves image imports to a small fake `StaticImageData` (`src`, `width`, `height`, `blurDataURL`) through a tiny plugin in `vitest.config.mts` | `vi.mock("next/image")` in every test file | In Vitest an image import is a plain string, and `next/image` throws on `placeholder="blur"` without a `blurDataURL`. One stub keeps the real `next/image` running in every test |
| The image-path test also reads `import … from "@/public/…"` | Leaving it | Otherwise the hero silently drops out of what the test checks |

## Out of scope

- A larger hero photo (a data swap later, no code change). Until then the photo is upscaled and soft on big screens.
- Art direction (`<picture>` with a portrait crop).
- A sticky header or a header background change.
- Animating anything outside the hero.

## Acceptance criteria

- [ ] From `lg`, the hero fills the viewport height (`100svh`); below `lg`, its height is unchanged.
- [ ] The hero image is a static import with `placeholder="blur"`, still `loading="eager"`, `fetchPriority="high"`, `quality={60}`, `sizes="100vw"`.
- [ ] The hero contains the `h1` (`heroTitle`), a link `heroCta` → `/${locale}/menu`, a link `contact` → `/${locale}/contact`, and (`lg+` only) a link named `scrollToAbout` → `#about`.
- [ ] Hero and button text measure at least 4.5:1 against the photo plus gradient at 1024, 1440 and 1920 px wide (DevTools picker on the lightest area behind the text).
- [ ] With motion allowed: the photo eases from 1.05 to 1; the title, buttons and cue fade up in that order. The photo is never transparent.
- [ ] With reduced motion: nothing animates and anchor links jump instead of scrolling smoothly.
- [ ] With JS disabled: everything is visible (the CSS animations still end in the visible state).
- [ ] No horizontal scrollbar at any width during or after the load motion.
- [ ] `scrollToAbout` exists in both dictionaries (the parity test passes).
- [ ] The motion guard test fails if `animate-fade-up` is added without `motion-safe:`.
- [ ] `data/images.test.ts` finds `/anessis-hero-front.jpg` through its import.
- [ ] Manual: Lighthouse (mobile and desktop) on `/en` and `/el` is 99–100 with CLS 0; LCP element is still the hero image; scores in the PR's Evidence section.
- [ ] `pnpm lint`, `format:check`, `tsc --noEmit`, `test` and `build` pass.

## Dependencies

- **Spec 6:** `app/[locale]/page.test.tsx` and the `#about` target.

## Tasks

One commit per task. Hero assertions go in `app/[locale]/page.test.tsx`, scoped to the hero with `within(getByRole("heading", { level: 1 }).closest("section")!)`.

1. **Static import with blur.**
   *Failing test first:* expect the hero `img` to have `placeholder` blur applied (its `style.backgroundImage` contains `data:image`). **Red.** Then switch to `import heroImage from "@/public/anessis-hero-front.jpg"` with `placeholder="blur"`. The test then fails differently (`next/image` reports a missing `blurDataURL`, because in Vitest the import is a string). Add the image-import stub plugin to `vitest.config.mts`. **Green.**
2. **The image-path test reads imports.**
   *Failing test first:* in `data/images.test.ts`, assert that `componentPaths` contains `/anessis-hero-front.jpg`. **Red:** the import isn't a quoted `/…` string. Then also collect `from "@/public/…"` specifiers and turn them into `/…` paths.
3. **Contact button.**
   *Failing test first:* within the hero, a link named `dict.contact` with `href="/en/contact"`. **Red.** Then add the outline button next to the menu button, in a `flex flex-wrap gap-3` row.
4. **Scroll cue.**
   *Failing test first:* within the hero, a link named `dict.scrollToAbout` with `href="#about"`. **Red.** Then add the key to both dictionaries and the chevron link (`hidden lg:flex`, SVG `aria-hidden`, focus ring white on charcoal).
5. **Height, title size, accent bar.** `lg:min-h-[100svh]`, `overflow-hidden`, the larger `clamp`, `text-balance`, `max-w-3xl`, and a decorative `aria-hidden` bar. No unit test (layout and looks): check by eye at 375, 1024, 1440 and 1920 px.
6. **Guard `animate-*` behind `motion-safe:`.**
   *Failing test first:* in `motion-classes.test.ts`, `unsafeMotionClasses("animate-fade-up motion-safe:animate-hero-zoom")` returns `["animate-fade-up"]`. **Red.** Then extend the rule so any `animate-` utility needs `motion-safe:` (hover/active not required).
7. **Load motion.** Add the two keyframes and `--animate-*` tokens to `@theme` in `globals.css`, and the `motion-safe:animate-…` + delay classes to the photo, title block, buttons and cue. The step 6 test stays green. No unit test (jsdom doesn't run CSS): check by eye, with reduced motion emulated, and with JS off.
   *Watch out:* animate `scale` and `translate` (the properties Tailwind v4 uses), not `transform`, so nothing fights with the button hover lift.
8. **Smooth scroll.** Add `motion-safe:scroll-smooth` and `data-scroll-behavior="smooth"` to `<html>` in the layout. No unit test (the layout imports `next/font`, which doesn't run in Vitest): check that the cue and the footer's `#events` link scroll smoothly, that they jump under reduced motion, and that navigating between pages starts at the top without scrolling.
9. **Verify** (no commit): contrast at three widths, reduced motion, JS off, no horizontal scroll, and Lighthouse on `/en` and `/el` (mobile and desktop).
