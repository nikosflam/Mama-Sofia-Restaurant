---
name: review-checklist
description: Review a component or page against this project's fixed checklist (accessibility, i18n, Server vs Client, images, placeholders). Use when Nikos asks to review a component or page.
---

# Review checklist

Review the component or page he names. If he names none, ask which one. Read it, along with the components it renders and the data and dictionary entries it uses.

This is a review only: don't edit files. Report the problems and propose fixes.

## Accessibility
- Every interactive element is reachable by keyboard and has a visible focus ring.
- Form fields have labels. Buttons and links have an accessible name.
- ARIA attributes are correct and match the current state. Prefer native HTML over ARIA.
- Heading levels are in a logical order.
- Text contrast is at least 4.5:1. Check the real colour pairs, including opacity, hover states and text over images.

## i18n
- No hardcoded user-facing strings, including `alt`, `aria-label` and metadata.
- Every string exists in both EN and EL, whether it is in `dictionaries/` or `data/`.
- Text in a different language from the page has a `lang` attribute.
- Dates and prices are formatted for the locale.

## Server vs Client Component
- `"use client"` is there only if state, effects, event handlers or browser APIs need it.
- The client part is as small as is practical, and receives only the props it needs.

## Images
- Photos use `next/image`.
- `width` and `height`, or `fill` with a sized parent, prevent layout shift.
- `sizes` matches the rendered layout.
- Any `quality` value is listed in `images.qualities` in `next.config.ts`.
- Only the likely LCP image loads eagerly with high priority.
- `alt` text describes the image in the page's language. Decorative images use `alt=""`.

## Leftover placeholders
- No placeholder text, sample images, `example.com` URLs, TODOs or "coming soon" content. List any that are intentional separately.

## Report
- For each section, say **pass**, **fail** or **n/a**.
- For each failure, give the file and line, the impact and a proposed fix. Order failures by severity.
- Say what you couldn't verify from the code alone, such as appearance in a browser.
