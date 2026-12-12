# 26 · cocktails

## Goal

Add six classic cocktails to the Menu page's Drinks section, after the Homemade Lemonade. This is a data-only change in `data/menu.json`. A test pins the list and checks the shape of every menu item. The prices are drafts: the PR doesn't merge until the owner confirms the list and the prices.

| id | Name (EN and EL) | EN description | EL description | Price |
|---|---|---|---|---|
| 27 | Negroni | Gin, Campari, sweet vermouth, orange peel. | Τζιν, Campari, γλυκό βερμούτ, φλούδα πορτοκαλιού. | 9 (draft) |
| 28 | Margarita | Tequila, triple sec, fresh lime, salted rim. | Τεκίλα, triple sec, φρέσκο λάιμ, αλάτι στο χείλος. | 9 (draft) |
| 29 | Aperol Spritz | Aperol, prosecco, soda, orange slice. | Aperol, prosecco, σόδα, φέτα πορτοκαλιού. | 9 (draft) |
| 30 | Mojito | White rum, fresh mint, lime, sugar, soda. | Λευκό ρούμι, φρέσκος δυόσμος, λάιμ, ζάχαρη, σόδα. | 9 (draft) |
| 31 | Old Fashioned | Bourbon, sugar, Angostura bitters, orange peel. | Bourbon, ζάχαρη, Angostura bitters, φλούδα πορτοκαλιού. | 9 (draft) |
| 32 | Espresso Martini | Vodka, coffee liqueur, fresh espresso. | Βότκα, λικέρ καφέ, φρέσκος espresso. | 9 (draft) |

Every record has `"category": "drink"` and `"allergens": []`. None has `featured` or `dietary`.

## Decisions

| Decision | Rejected alternative | Why |
|---|---|---|
| Reuse the `"drink"` category, cocktails after the lemonade | A new `"cocktail"` category with its own "Cocktails" section | Reusing it keeps the diff to `data/menu.json`. A new category would change the type, both dictionaries and the page, only to separate seven drinks |
| Cocktail names stay in Latin letters in both languages; only the descriptions are translated | Greek transliterations (Νεγκρόνι, Μοχίτο) | This is how Greek bar menus write them, and the data already does it ("Smokey margarita Beerõkouto") |
| The cocktail is called plain "Margarita", next to the Smokey Margarita pizza | "Classic Margarita", "Margarita (cocktail)" | They are in different sections, and the ingredient lists make clear which is which |
| €9.00 draft price on all six. The PR merges only after the owner confirms the list and the prices (task line in `README.md`) | Merging with guessed prices; waiting for prices before writing the PR | A made-up price, or a drink the bar doesn't make, misleads a real customer. Spec 12 kept the wine photo off the site for the same reason. The draft lets the work and the review happen now |
| No `dietary` flags on cocktails | Marking them vegan | Flags ship only when the owner has confirmed them (spec 22). Spec 22's expected-flags test doesn't change |
| `data/menu.test.ts` pins the `drink` list and checks the shape of every item: unique `id`, non-empty `name`/`description` in EN and EL, `price > 0` | Trusting the `as Dish[]` cast | The cast checks nothing at runtime. Seven new hand-written records are exactly where a missing Greek description or a duplicate id would slip in |
| The cocktails stay in spec 23's `group-drinks`, under the craft-beer photo | A third photo group for cocktails | There is no cocktail photo in the repo. One can be added later as a third group |

## Out of scope

- A separate Cocktails section or heading.
- Wine, spirits by the glass, soft drinks beyond the lemonade.
- Cocktails on the Home preview.
- A cocktail photo or a third photo group.

## Acceptance criteria

- [ ] The `drink` items in `data/menu.json`, in file order, are Homemade Lemonade followed by the six cocktails in the table's order, with the table's text.
- [ ] `/en/menu` and `/el/menu` list the six under Drinks / Ποτά, each with its description and a price formatted like the others.
- [ ] `data/menu.test.ts` is green. It fails if you duplicate an `id`, empty one `el` description or set a price to 0.
- [ ] `README.md` has the task line "Owner confirms the cocktail list and prices (spec 26)".
- [ ] The prices in the merged PR are the owner's (or the owner has confirmed €9.00). The PR description says which.
- [ ] `pnpm lint`, `format:check`, `tsc --noEmit`, `test` and `build` pass.

## Dependencies

None. If spec 22 has landed, add to its `data/menu.test.ts`. If not, create that file (node environment; no `// @vitest-environment` comment needed).

## Tasks

One commit per task.

1. **Cocktails are on the menu, and the menu data is checked.**
   *Failing test first:* in `data/menu.test.ts`: (a) the `en` names of the items with `category === "drink"`, in order, equal `["Homemade Lemonade", "Negroni", "Margarita", "Aperol Spritz", "Mojito", "Old Fashioned", "Espresso Martini"]`. **Red:** only the lemonade exists. Then add (b), the shape check over every item: ids are unique (`new Set(ids).size === ids.length`), `name.en`, `name.el`, `description.en` and `description.el` are non-empty after `trim()`, and `price > 0`. (b) is green on today's data. Run it once after breaking a record by hand, to see it fail. Then add the six records from the table to `data/menu.json` after the lemonade, and the `README.md` task line.
   *Watch out:* (a) depends on where the records sit in the file, because the page renders items in file order. Add them anywhere else and the Drinks section shows them in a different order, and the test catches it.
2. **Verify** (no commit): look at `/en/menu` and `/el/menu` at 375px (long Greek descriptions wrap without pushing the price under the name), and put the owner's confirmation in the PR description. Add the `INTERVIEW_NOTES.md` line (draft prices held behind owner confirmation) and the `LEARNING_LOG.md` line.
