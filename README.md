Lighthouse 99–100 mobile and desktop
Deploy a private preview and open it on your phone. Re-check each host’s terms before anything commercial, as in your notes.	1.5-2 h
Known gap: the contact route (/api/contact) has an in-memory rate limit (5 requests per IP per 10 min), but each server instance keeps its own counts and a restart clears them, so it only stops one client flooding the form. Alongside it v1 relies on the honeypot, field limits and the 16 KB body cap. Replace it with a shared store (Upstash, @upstash/ratelimit) or the host firewall before a real client launch, or if the Resend dashboard shows abuse.	1 h
Replace the placeholder family story (`familyStoryMore` in data/about.ts, EN and EL) with the owner's real text.	0.5 h
Confirm with the owner whether dishes 14 and 22 (Furaido Chicken), 17 (Truffle Fries) and 18 (Tokyo Street Fries) are really vegan; the descriptions say otherwise, so they have no icon yet.	0.5 h
Owner confirms the cocktail list and prices (spec 26)	0.5 h
