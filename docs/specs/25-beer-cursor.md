# 25 · beer-cursor

## Goal

On devices with a mouse, a small beer (`src/assets/icons/beer.svg`) follows the pointer across the whole site, trailing a little behind it. It's decoration only: the native cursor is never hidden, the beer never catches clicks, screen readers never see it, and it's off for touch devices and for anyone who asked for reduced motion.

## Decisions

| Decision | Rejected alternative | Why |
|---|---|---|
| Whole site: `<BeerCursor />` rendered once in `app/[locale]/layout.tsx`, after `Footer` | Only over the Home beer band | Nikos's call (grilling Q38). One component at layout level also means one listener and no per-page wiring |
| New Client Component `components/beer-cursor.tsx`. It renders `null` on the server and on first render, then turns on after mount only if `matchMedia("(pointer: fine)")` matches and `matchMedia("(prefers-reduced-motion: reduce)")` doesn't. Both are checked once at mount, like `Reveal` | Checking in CSS; listening for changes | Media queries in JS need `window`, which only exists after mount. Rendering nothing first means no hydration mismatch. Known limit, logged: a mid-session settings change needs a reload |
| Ignore events whose `pointerType` isn't `"mouse"` | Trusting `(pointer: fine)` alone | `(pointer: fine)` describes only the *primary* pointer. On a touchscreen laptop a tap would otherwise make the beer jump to the finger |
| `position: fixed` at `left-0 top-0`, moved with `transform: translate3d(x + 16px, y + 16px, 0)` from `clientX`/`clientY` | `position: absolute` with `getBoundingClientRect` | At layout level no transformed ancestor wraps it, so `fixed` really is fixed to the viewport, with no layout reads at all. A comment warns it must never go inside `Reveal` or anything with `transform`/`translate`, which would make `fixed` relative to that element |
| `pointermove` on `window` (`{ passive: true }`) only stores the target. A `requestAnimationFrame` loop moves the beer toward it with lerp (`current += (target − current) × 0.2`) and writes only `transform`. The loop stops when both axes are within 0.5px (then snaps), and restarts on the next move | Writing on every `pointermove`; a CSS `transition` on `transform`; an endless loop | One DOM write per frame however many events arrive. `transform` is compositor-only (no layout, no paint, no CLS). Stopping when settled means no work while the mouse rests. Known limit, logged: lerp per frame runs faster on 120 Hz screens (remove with a time-based factor) |
| Position lives in refs and is written straight to the element's `style`, not in React state | `useState` for x/y | State would re-render the component 60 times a second. Refs change without rendering |
| The first move snaps the beer to the pointer before showing it | Lerping from (0, 0) | Otherwise it flies in from the top-left corner on the first move |
| Hide when the pointer leaves the window (`pointerout` on `document` with no `relatedTarget`); show again on the next move. Visibility via `data-visible` + `opacity-0 data-[visible]:opacity-100 transition-opacity` | Leaving it stranded at the edge | A beer stuck at the window edge looks broken |
| Root: `aria-hidden="true"`, `pointer-events-none`, `z-50`. Image: `next/image` with `width={32} height={32}` and `alt=""`. The +16px offset keeps it beside the native cursor, never on top of it | Hiding the native cursor (`cursor: none`) | Never hide the real cursor: it's the precise one, and users rely on it. `pointer-events-none` lets every click go through. `z-50` keeps it above the header and the drawer |

## Out of scope

- Any change to the native cursor.
- Hover effects (the beer reacting to links or buttons).
- A setting to turn it off (reduced motion already does).

## Acceptance criteria

- [ ] With spec 19's default `matchMedia` (everything false), `BeerCursor` renders nothing.
- [ ] With a fine pointer and reduced motion, it renders nothing.
- [ ] With a fine pointer and no reduced motion: the first mouse `pointermove` shows the beer at pointer + 16px. A second move lerps 20% of the distance per frame, settles on the target, and then schedules no more frames.
- [ ] A `pointermove` with `pointerType: "touch"` doesn't show or move the beer.
- [ ] `pointerout` from the document hides it. Unmounting removes the listeners and cancels any pending frame.
- [ ] The root has `aria-hidden="true"` and `pointer-events-none`. The image has `alt=""`.
- [ ] Manual, on every page at 1280px: the beer trails the cursor, the native cursor stays visible, links, buttons, the language switch and the contact form all still work under it. It's gone with reduced motion emulated and in DevTools touch emulation. A Performance recording while moving the mouse shows no long tasks.
- [ ] Manual: Lighthouse mobile and desktop on `/en` and `/en/menu` stays 99–100 with CLS 0.
- [ ] `INTERVIEW_NOTES.md` has the decisions (refs over state; rAF + lerp; `pointerType` check) and the two known limits.
- [ ] `pnpm lint`, `format:check`, `tsc --noEmit`, `test` and `build` pass.

## Dependencies

- **Spec 19:** the default `matchMedia` stub (the component's tests override it).

## Tasks

One commit per task. All assertions go in the new `components/beer-cursor.test.tsx` (jsdom).

1. **Off unless fine pointer and motion allowed.**
   *Failing test first:* with the default stub, render → `container` is empty. Stub `matchMedia` so `(pointer: fine)` and `(prefers-reduced-motion: reduce)` both match → empty. **Red:** no component. Then build the component with the mount check only (it renders the root with the image when enabled).
2. **Follows the mouse with lerp, and stops when settled.**
   *Failing test first:* `vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame"] })`, fine pointer stub. Dispatch a mouse `pointermove` at (0, 0) on `window`: visible, transform `translate3d(16px, 16px, 0)`. Move to (100, 0), `vi.advanceTimersToNextFrame()`: transform `translate3d(36px, 16px, 0)`. Advance until settled: `translate3d(116px, 16px, 0)`, and `vi.getTimerCount()` is 0. A `pointerType: "touch"` move changes nothing. The root is `aria-hidden` with `pointer-events-none`, and the image has `alt=""`. **Red.** Then add the listener, refs and frame loop.
   *Watch out:* check that jsdom's `PointerEvent` carries `pointerType`. If `fireEvent` falls back to a plain `MouseEvent`, the property is missing and every event looks like "not a mouse". Build the event with `new PointerEvent(...)`, or define `pointerType` on it.
3. **Hides on leaving the window; cleans up on unmount.**
   *Failing test first:* dispatch `pointerout` on `document` with `relatedTarget: null` → `data-visible` is gone. Spy on `window.removeEventListener` and `cancelAnimationFrame`; unmount mid-animation → both were called. **Red.** Then add the handler and the cleanup.
4. **Render it in the layout** (no test: Testing Library can't render a root layout that owns `<html>`). Add `<BeerCursor />` after `Footer` with the "never inside a transformed element" comment.
5. **Verify** (no commit): the manual checks above, then Lighthouse. Add the `INTERVIEW_NOTES.md` and `LEARNING_LOG.md` lines.
