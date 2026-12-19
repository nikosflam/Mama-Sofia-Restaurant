# Updating events

Events are one file: `data/events.json`, an array with one object per event. Order
doesn't matter; the site sorts by date. Copy an existing entry as a template.

| Field                   | Required | Value                                                    |
| ----------------------- | -------- | -------------------------------------------------------- |
| `id`                    | yes      | Unique, kebab-case, e.g. `christmas-event-2026`          |
| `title.en` / `title.el` | yes      | Event name in both languages                             |
| `text.en` / `text.el`   | yes      | One or two sentences in both languages                   |
| `date`                  | yes      | `YYYY-MM-DD`, the day of the event                       |
| `photo`                 | no       | Path of the poster in `public/`, starting with `/`       |
| `photoAlt.en` / `.el`   | no       | What the poster shows and says, in both languages        |
| `photoWidth`            | no       | Poster width in pixels                                   |
| `photoHeight`           | no       | Poster height in pixels                                  |

The four photo fields go together: give all of them or none (`types/event.ts`).

## Photos

Put the file in `public/` and set `photo` to `/file-name.jpg`. Get its size with:

```bash
sips -g pixelWidth -g pixelHeight public/file-name.jpg
```

## What happens on its own

From the day after `date` (Athens time), an event moves from Upcoming to Past with a
"Finished" badge. The home page shows only the three most recent past events, so
removing old ones is optional. To remove one, delete its object, and its photo in
`public/` if nothing else uses it.

## Check and publish

1. `pnpm test`: `data/images.test.ts` fails if a `photo` path doesn't exist in `public/`.
2. `pnpm dev` and look at the Events section on `/en` and `/el`. The JSON is cast,
   not validated, so a misspelled field only shows up on the page.
3. Commit and push to `main`; Vercel deploys it.
