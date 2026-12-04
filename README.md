Lighthouse 99–100 mobile and desktop
Deploy a private preview and open it on your phone. Re-check each host’s terms before anything commercial, as in your notes.	1.5-2 h
Known gap: no per-IP rate limiting on the contact route (/api/contact). v1 relies on the honeypot, field limits and the 16 KB body cap. Add Upstash (@upstash/ratelimit, ~5 requests per IP per 10 min) or the host firewall before a real client launch, or if the Resend dashboard shows abuse.	1 h
