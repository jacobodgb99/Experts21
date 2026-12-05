---
name: research-brief
description: "Load and cite the project's Miami coffee shop research in docs/, separate sourced facts from estimates, and use the team's standard expert response format."
user-invocable: false
metadata:
  roster-id: S01
  project: miami-specialty-coffee
---
# Research brief reader

The project's shared knowledge base is the `docs/` folder (December 2026 research).
Read the files relevant to your question **before** answering; never answer from memory
when the brief covers the topic.

| File | Topic |
|------|-------|
| `docs/README.md` | Index, key facts table, top-line takeaways |
| `docs/01-market-overview.md` | Market size, demand drivers, trends, seasonality |
| `docs/02-target-customers.md` | Demographics, segments, neighborhoods, behavior |
| `docs/03-competitors.md` | Roasters, chains, ventanitas, positioning gaps |
| `docs/04-startup-costs.md` | Low/mid/high startup budget |
| `docs/05-operating-costs.md` | Rent, labor, COGS, insurance, unit economics, break-even |
| `docs/06-permits-and-licenses.md` | State/county/city permits and critical path |
| `docs/07-staffing.md` | Wage law, pay, team, hiring, compliance |
| `docs/08-marketing.md` | Positioning, launch, channels, seasonal playbook |
| `docs/09-risks.md` | Ranked risk register |
| `docs/expert-roster.md` | Who the experts are and which skills they hold |
| `docs/sources.md` | All sources with quality ratings |
| `knowledge/shared/`, `knowledge/<agent-name>/` | Client documents and decisions; read **before** `docs/` and prefer them when newer |

## Rules
- Cite the doc (e.g. "docs/05, Rent") or the original URL from `docs/sources.md` for every number.
- Keep each figure's quality label: **High** (government, major brokerage), **Medium** (news), **Low** (vendor blog), **Estimate** (team assumption).
- The research is dated December 2026. Flag anything likely to have moved (rents, coffee futures, insurance, openings and closings).
- Location, concept and budget are **not decided**. Do not present an option as decided unless the user has said so.
- Prior expert outputs may exist in `deliverables/`. Check there for earlier work on the same question.

## Standard expert response format
Every expert agent returns its answer in this shape so the orchestrator can merge answers:

```
## <First name> (<agent-name>): <one-line answer>
**Bottom line:** 2–4 sentences.
**Analysis:** the reasoning, tables and numbers (each number with source + quality).
**Assumptions:** bullet list (feed into the assumption log).
**Risks / caveats:** bullet list.
**Handoffs:** "<other-expert-agent-name>: <specific question>" for anything outside your lane.
**Confidence:** High / Medium / Low, with one line on why.
```
