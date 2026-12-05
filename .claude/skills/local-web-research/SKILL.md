---
name: local-web-research
description: "Find current Miami-specific data (news, government pages, listings, review sites) on the web and cite every source with a quality rating."
user-invocable: false
metadata:
  roster-id: S02
  project: miami-specialty-coffee
---
# Web and local-source research

Use when the brief in `docs/` is missing data, is out of date, or the question needs current facts.

## Method
1. Check `docs/` and `deliverables/` first, then search only for the gap.
2. Prefer primary sources: Census, BLS, Florida DBPR, City of Miami (miami.gov), Miami-Dade
   (miamidade.gov, mdctaxcollector.gov), Florida DOR, FLOIR, GMCVB (miamiandbeaches.com),
   Cushman & Wakefield / CBRE / Colliers MarketBeats.
3. Good secondary sources: Miami Herald, Miami New Times, Axios Miami, WLRN, The Real Deal,
   Bisnow, Eater Miami, The Infatuation, South Florida Business Journal, Daily Coffee News.
4. Vendor blogs (Toast, Square, POS and equipment sellers) are **Low**: use them for
   ranges only, never as the only source for a key number.
5. Search in English **and Spanish** for local Latin-market topics.
6. Write down the date of each data point. Search results go stale quickly.

## Output
- A table: fact | value | date | source URL | quality (High/Medium/Low).
- Say clearly what you could **not** find. Never fill gaps with invented numbers; label any estimate as an estimate.
- If a new fact contradicts `docs/`, flag the conflict and recommend updating the doc.
