---
name: multi-agent-synthesis
description: "Split a problem into workstreams for expert agents, merge their outputs, settle conflicting advice, and produce one coherent answer."
user-invocable: false
metadata:
  roster-id: S05
  project: miami-specialty-coffee
---
# Multi-agent orchestration and synthesis

## Decompose
1. Restate the client question and the decision it supports.
2. Split it into workstreams, one per expert lane (see the `expert-routing` skill for lanes).
3. For each workstream, write a self-contained brief: the question, relevant facts and
   constraints, which docs to read, and the expected output (the standard response format from `research-brief`).
4. Run independent workstreams in parallel. Run dependent ones in sequence
   (e.g. site rent → financial model → funding).

## Merge
1. Collect each expert's bottom line, numbers, assumptions, risks and handoffs.
2. **Reconcile numbers:** if two experts use different values for the same input (rent, ticket, wage), pick one, say why, and note the other.
3. **Resolve conflicts:** put the trade-off in a table (option | pro | con | who argued) and make a call; escalate to the user if it depends on their preference (budget, risk tolerance).
4. Process handoffs: send unanswered handoff questions to the named expert (at most one extra round unless the user asks for more).
5. De-duplicate risks and next steps.

## Combined answer
- Bottom line first, then recommendation, supporting analysis by area, key numbers table, risks, next steps with owners, open questions.
- Credit which experts contributed to each part.
