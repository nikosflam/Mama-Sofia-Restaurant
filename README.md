Next tasks
#	Task	How	Time
1	Finish the menu logic	Fix the points above, add one sample drink, hide empty sections, extract DishList, wrap in <main>. Retype the Greek salad name and fix dish 1. Commit each change separately.	45-60 min
2	Design basics	Sketch Home and Menu on paper (mobile only). Browse 3 restaurant sites you like and note what you’d borrow. Choose the palette and fonts, then put them in globals.css.	1-1.5 h
3	Style header and menu	Mobile first, then sm:/md: breakpoints. Constrain the width, add spacing between items, and put the price on the right of each item. Check color contrast and keyboard focus styles. Test on your real phone (the dev server is reachable over your local network) or with DevTools device mode.	2-3 h
4	Site config file	Create something like lib/site.ts holding the phone, address and opening hours, and use it in the header. One place for the owner to change.	30-45 min
5	Build the Home page	Hero with next/image, hours, a menu preview, phone and address. Reviews only if real and sourced. Add the new strings to both dictionaries.	3-4 h
6	Contact page (static)	Maps link, tel: link, hours, and a form with labels and autocomplete attributes. No backend yet.	2 h
7	Per-language metadata	Look up generateMetadata, so title and description change with the language, plus alternates for hreflang.	1 h
8	Single source of truth for locales	One list drives the proxy, the header, and the dictionaries.	45 min
9	Quality pass and first deploy	Run Lighthouse and fix what it flags. Deploy a private preview and open it on your phone. Re-check each host’s terms before anything commercial, as in your notes.	1.5-2 h