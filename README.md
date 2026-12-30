# Mama Sofia Anessis

Bilingual (English and Greek) website for Mama Sofia Anessis, a family restaurant in the Old Town of Rhodes. Visitors can read the menu, see upcoming events, book a table and contact the restaurant.

**Live site:** [beerokouto.vercel.app](https://beerokouto.vercel.app)

## What it does

- **Two languages, one URL each.** Every page exists under `/en` and `/el`, and the language switch keeps you on the same page.
- **Menu** with a sticky category nav that highlights the section you are reading, plus vegetarian and vegan icons.
- **Events** that move from "upcoming" to "past" on their own, using the date in Athens.
- **Reservations** through the restaurant's existing i-host booking page.
- **Contact form** that sends an email, with server-side validation, a honeypot, a body size limit and a rate limit.
- **Accessibility:** keyboard navigation, visible focus rings, screen reader announcements for the form and carousel, and animations that respect `prefers-reduced-motion`.
- **SEO:** canonical and `hreflang` links per page, Open Graph tags and schema.org `Restaurant` data.

## Tech stack

| Area      | Tools                                               |
| --------- | --------------------------------------------------- |
| Framework | Next.js 16 (App Router, Turbopack), React 19        |
| Language  | TypeScript                                          |
| Styling   | Tailwind CSS v4                                     |
| Form      | Zod (validation), Resend (email)                    |
| Testing   | Vitest, Testing Library                             |
| Quality   | ESLint with `jsx-a11y`, Prettier, GitHub Actions    |
| Hosting   | Vercel                                              |

## Run it locally

You need Node.js 26 (the version CI uses) and pnpm.

```bash
pnpm install
pnpm dev
```

Open [localhost:3000](http://localhost:3000); it redirects to `/en`.

The site runs without any configuration. Only sending the contact form needs environment variables. Copy `.env.example` to `.env.local` and set:

| Variable           | Value                                                                                             |
| ------------------ | ------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`   | An API key from [Resend](https://resend.com)                                                      |
| `CONTACT_TO_EMAIL` | The inbox that receives messages. With Resend's test sender, this must be your own account's email |

### Commands

| Command                  | What it does                                 |
| ------------------------ | -------------------------------------------- |
| `pnpm dev`               | Start the dev server                         |
| `pnpm test`              | Run the tests once                           |
| `pnpm lint`              | Run ESLint; any warning fails                |
| `pnpm format`            | Format the files with Prettier               |
| `pnpm exec tsc --noEmit` | Check types (run `pnpm exec next typegen` first in a fresh clone) |
| `pnpm build`             | Create a production build                    |
| `pnpm start`             | Serve the production build                   |

## Project structure

```text
app/[locale]/    Pages: home, about, menu, reservations, contact, privacy
app/api/contact/ Contact form endpoint
components/      UI components, with their tests next to them
data/            Content in both languages: menu, events, reviews, family story
dictionaries/    Interface text (en.json, el.json)
lib/             Site details, validation, locale and metadata helpers
docs/specs/      Specs written before building a feature
proxy.ts         Redirects paths without a language to /en
```

To add or change an event, follow [docs/updating-content.md](docs/updating-content.md). Phone, address, opening hours and links are all in [lib/site.ts](lib/site.ts).

## How it was built

The project started in November 2026 with the parts everything else depends on: language routing, then the menu, then the home page. The contact form and CI followed, and after that the photos, animations and redesign.

**Workflow.** Larger features started as a short spec in [docs/specs](docs/specs) listing the decisions, the rejected alternatives and the acceptance criteria. Changes were merged through pull requests, and CI runs lint, formatting, types, tests and a build on each one.

**AI assistance.** I built this with [Claude Code](https://claude.com/claude-code) as a pair programmer. It proposes small changes and I review each one before it goes in. The rules it follows are in [CLAUDE.md](CLAUDE.md), and automated hooks run lint, type checks and tests before it can finish a task.

**Decisions worth explaining**

| Decision | Why |
| -------- | --- |
| Render pages on each request instead of caching them | A cached page could keep showing a finished event as upcoming. The cost is a slower response than a static page |
| Link to i-host instead of building a booking form | i-host already knows the availability. A second system would risk double bookings |
| Keep events in a JSON file instead of a CMS | There are only a few events a year, so a CMS would add more upkeep than it saves |
| Return error codes from the form API, not sentences | The API stays language-neutral and each dictionary holds its own messages |
| Name colours by role (`surface`, `accent`), not by hue | The whole palette can change in one file, and it did |

**A bug that taught me something.** Every page's canonical link pointed to the home page, which tells search engines to ignore the other pages. The link was set in the shared layout, and the pages inherited it. A layout doesn't know the current path, so each page now sets its own.

The full record of decisions, bugs and tradeoffs is in [INTERVIEW_NOTES.md](INTERVIEW_NOTES.md), and the concepts I learned are in [LEARNING_LOG.md](LEARNING_LOG.md).

## Known limits and open tasks

**Technical**

- [ ] The contact form's rate limit (5 requests per 10 minutes per IP) is kept in memory, so each server instance counts separately and a restart clears it. Move it to a shared store such as Upstash, or use the host's firewall, before a client launch.
- [ ] Email uses Resend's test sender, which only delivers to the account owner. Verify a domain to send to the restaurant.
- [ ] Measure Lighthouse on the deployed site, mobile and desktop. The target is 99–100; earlier scores were measured on localhost.
- [ ] Check the terms of each hosting service before any commercial use.

