---
name: assumption-tracking
description: "Record every planning assumption with its source and confidence, and track the open questions listed in the research docs."
user-invocable: false
metadata:
  roster-id: S03
  project: miami-specialty-coffee
---
# Assumption and open-question tracker

Every number in this project is an assumption until it is backed by a quote, lease or contract.

## Assumption log format
Keep (or append to) `deliverables/assumption-log.md`:

| ID | Assumption | Value | Source | Quality | Owner agent | Status | Date |
|----|------------|-------|--------|---------|-------------|--------|------|
| AS-001 | Avg ticket | $8.50 | docs/05 | Estimate | financial-analyst | open | 2026-12 |

Status values: `open` (unverified), `validated` (backed by a quote or data), `replaced` (superseded; note the new ID).

## Rules
- When your answer depends on an assumption, list it under **Assumptions** in your response and give it an ID if it is new.
- Do not overwrite another agent's row. Add a new row and mark the old one `replaced`.
- Every doc in `docs/` ends with **Open questions**. When your work answers one, say which doc and question, and give the answer.
- Sensitivity: for important assumptions (rent, ticket size, transactions per day, labor %), say how the conclusion changes if the value is ±20%.
