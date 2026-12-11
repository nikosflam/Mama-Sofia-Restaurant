# 9 · social-stagger

## Goal

Reveal the Home social-links icons one after another (about 60 ms apart) when the strip scrolls into view. Their look doesn't change.

## Decisions

| Decision | Rejected alternative | Why |
|---|---|---|
| Reuse `Reveal` with a new `stagger` prop: the wrapper keeps the same hide/reveal logic but doesn't move itself; its children animate | A second observer component; JS timers per icon | One observer and one set of tests; the delay is pure CSS |
| The wrapper becomes a **named group** (`group/reveal`); icons use `group-data-[reveal=hidden]/reveal:opacity-0` and `…:translate-y-2` | An unnamed `group` | A named group can't be triggered by some other `.group` ancestor by accident |
| Each `<li>` gets `style={{ "--i": index }}`, and the item uses `[transition-delay:calc(var(--i)*60ms)]` | One hard-coded delay class per icon | Works for any number of icons; adding a fourth social link needs no CSS change |
| The stagger classes always sit on `SocialLinks` items, including in the footer | A prop on `SocialLinks` to turn them on | They only act inside a `group/reveal` whose `data-reveal` is `hidden`; the footer has neither, so nothing changes there |
| Transitions list `opacity` and `translate` (`transition-[opacity,translate]`) | `transition-transform` | Tailwind v4's `translate-*` sets the `translate` property, not `transform` (same pitfall as spec 3) |
| No stagger below `lg` | Forcing it | Below `lg` the hero isn't full screen, so the strip is on screen at load and `Reveal` never hides it: nothing visible flashes. That's the intended rule, not a bug |

## Out of scope

- Any change to the icons' look, size, colours or order.
- A stagger anywhere else (menu cards, events).
- The footer's social links (they're never wrapped in `Reveal`).

## Acceptance criteria

- [ ] `renderToString(<Reveal stagger>…</Reveal>)` contains the children and no `data-reveal` (visible without JS).
- [ ] With `stagger`, below the viewport at mount, the wrapper gets `data-reveal="hidden"` and loses it on intersect, exactly like the default `Reveal`.
- [ ] Without `stagger`, `Reveal`'s output and classes are unchanged (existing tests pass untouched).
- [ ] Each social `<li>` has `--i` equal to its index (0, 1, 2).
- [ ] The Home strip is wrapped in `<Reveal stagger>`; the footer strip isn't.
- [ ] Manual (`lg+`): scrolling past the hero shows the icons fading up one after another; with reduced motion emulated, they're just there.
- [ ] Manual: with JS disabled, the icons are visible.
- [ ] Manual: Lighthouse (mobile) on `/en` stays 99–100 with CLS 0.
- [ ] `pnpm lint`, `format:check`, `tsc --noEmit`, `test` and `build` pass.

## Dependencies

- **Spec 7:** the full-screen hero at `lg+`, without which the strip is never below the fold. Independent of spec 8.

## Tasks

One commit per task.

1. **`stagger` keeps the reveal behavior.**
   *Failing test first:* in `components/reveal.test.tsx`, the existing "below the viewport" and "reveal on intersect" cases run again with `<Reveal stagger>` (an `it.each` over `[false, true]`). **Red:** TypeScript rejects the unknown prop. Then add `stagger?: boolean`.
2. **`stagger` doesn't move the wrapper.**
   *Failing test first:* with `stagger`, the wrapper's `className` contains `group/reveal` and not `data-[reveal=hidden]:opacity-0`. Without it, the className is unchanged. **Red.** Then switch the classes on `stagger`.
   *Why test class names here:* the observable difference between the two modes is exactly which element carries the hiding classes; there's no other DOM signal.
3. **Per-icon index.**
   *Failing test first:* a new `components/social-links.test.tsx` (jsdom) expects each `li`'s `style.getPropertyValue("--i")` to be `"0"`, `"1"`, `"2"`. **Red.** Then add the style.
   *Watch out:* React's `CSSProperties` type has no custom properties, so `{ "--i": index }` needs `as CSSProperties`. Explain in a short comment why the cast is safe.
4. **Item styles and wrapping.** Add `transition-[opacity,translate] duration-500 ease-out [transition-delay:calc(var(--i)*60ms)] group-data-[reveal=hidden]/reveal:opacity-0 group-data-[reveal=hidden]/reveal:translate-y-2` to the `li`, and wrap the Home strip in `<Reveal stagger>`. No unit test (jsdom doesn't run CSS): check by eye at `lg+`, with reduced motion, and with JS off.
5. **Verify** (no commit): Lighthouse on `/en`; scores in the PR.
