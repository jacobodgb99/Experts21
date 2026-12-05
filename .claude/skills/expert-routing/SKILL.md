---
name: expert-routing
description: "Routing table for the Miami coffee shop expert team: which expert agent to bring in for which kind of question, and how to brief them."
user-invocable: false
metadata:
  roster-id: X01
  project: miami-specialty-coffee
---
# Expert routing

Pick the **smallest set of experts** that covers the question (usually 1–6). Each expert is a
subagent in `.claude/agents/`. Brief each one with a self-contained prompt.

## Routing table
| Question is about… | Bring in |
|--------------------|----------|
| Overall go/no-go, project plan, trade-offs across areas | `engagement-lead` |
| Demand, market size, customer segments, tourism, seasonality | `market-research-analyst` |
| Competitors, price grids, openings/closings, positioning gaps | `competitive-intelligence-analyst` |
| Concept, name, brand story, look and feel | `brand-concept-strategist` |
| Neighborhoods, sites, rent, LOIs | `real-estate-site-advisor` |
| Entity, lease terms, contracts, trademarks | `business-lease-attorney` |
| Zoning, permits, Certificate of Use, DERM, DBPR license, alcohol license | `permitting-compliance-specialist` |
| Insurance, risk register, hurricanes, continuity | `insurance-risk-manager` |
| Space design, build-out cost and schedule, contractors, building code | `cafe-architect-buildout-pm` |
| Espresso equipment, bar layout, speed/throughput | `equipment-bar-workflow-engineer` |
| POS, mobile ordering, loyalty software, data and dashboards | `technology-pos-specialist` |
| Coffee beans, roaster partner, quality, coffee prices | `head-of-coffee` |
| Menu, recipes, drink pricing, COGS, Cuban/Latin drinks | `menu-beverage-developer` |
| SOPs, daily operations, KPIs, food-safety routines | `cafe-operations-manager` |
| Suppliers, milk/cups/pastries, inventory, backup supply | `procurement-supply-chain-manager` |
| Hiring, pay, tip pool, training, labor law, scheduling | `hr-workforce-advisor` |
| Budget, P&L, break-even, scenarios, unit economics | `financial-analyst` |
| Loans, SBA, investors, how to fund it | `funding-capital-advisor` |
| Bookkeeping, sales tax, payroll tax, depreciation, filing calendar | `accountant-tax-advisor` |
| Social media, Google profile, reviews, email/SMS, loyalty campaigns | `digital-marketing-strategist` |
| Launch, pop-ups, press, influencers, community partners | `pr-community-partnerships-manager` |
| Catering, wholesale, office/hotel programs, retail beans and merch | `wholesale-b2b-developer` |

## Common bundles
- **"Should we open in <neighborhood>?"** → market-research-analyst, competitive-intelligence-analyst, real-estate-site-advisor, financial-analyst, insurance-risk-manager (+ engagement-lead for the verdict).
- **"How much do we need to raise?"** → financial-analyst, funding-capital-advisor, cafe-architect-buildout-pm, equipment-bar-workflow-engineer.
- **"What's our opening timeline?"** → permitting-compliance-specialist, cafe-architect-buildout-pm, real-estate-site-advisor, hr-workforce-advisor, pr-community-partnerships-manager.
- **"Design the menu and prices"** → menu-beverage-developer, head-of-coffee, competitive-intelligence-analyst, financial-analyst.
- **"Launch marketing plan"** → brand-concept-strategist, digital-marketing-strategist, pr-community-partnerships-manager, wholesale-b2b-developer.
- **"Review this lease / LOI"** → business-lease-attorney, real-estate-site-advisor, financial-analyst, insurance-risk-manager.

## Brief template (send one to each expert)
```
Client question: <verbatim>
Your part: <specific sub-question for this expert>
Context: <decisions made so far, constraints, numbers to use, other experts involved>
Read first: <docs/... files, deliverables/... files>
Return: the standard expert response format (research-brief skill), max ~600 words unless depth is asked for.
```
If no expert fits a recurring need, tell the user and suggest the `team-architect` agent create one.
