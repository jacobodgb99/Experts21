# Knowledge folders

Each expert agent has its own folder here: `knowledge/<agent-name>/`. Every agent reads
`knowledge/shared/` and its own folder **before answering**, so this is where you put the
client's own, most current material: quotes, listings, contracts, notes, data exports.

- `shared/`: things every agent should know (client brief, decisions made, budget ceiling).
- `<agent-name>/`: documents for that specialist. Each folder's README lists what belongs there.

## How to add documents
- Formats: Markdown or text (best), CSV, PDF and images also work (agents can read them).
- Name files `YYYY-MM-DD-short-topic.ext` (e.g. `2027-01-15-broker-quote-little-river.pdf`).
- At the top of notes, write the source and date. Newer knowledge files win over `docs/` when they conflict; agents will say so.
- Keep each file focused; split very large documents.
- **Don't store secrets or sensitive personal data** (passwords, bank or card numbers, SSNs, staff personal records). This folder is committed to Git.
