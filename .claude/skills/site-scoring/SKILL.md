---
name: site-scoring
description: "Score candidate café sites on lease economics: rent plus NNN as a share of projected sales, TI allowance, free rent and second-generation status."
user-invocable: false
metadata:
  roster-id: S13
  project: miami-specialty-coffee
---
# Site scoring and lease economics

## Rent benchmarks (docs/05)
- Miami-Dade retail average asking ~$50.27/sq ft/yr (Q3 2026, Cushman & Wakefield, High).
- Wynwood $65–$80+ average, F&B often $60–$70, prime blocks $100+; side streets as low as ~$35 (CoStar/The Real Deal/listings, Medium).
- Brickell and Miami Beach > $70 (Bisnow, date unclear, Medium).
- NNN add-on roughly $12–$25/sq ft/yr (Estimate; confirm per listing).

## Core test
`Occupancy % = (base rent + NNN) ÷ projected annual sales`
- ≤10–12% healthy · 12–15% caution · >15% red flag (docs/05, docs/09).
- Example: 1,200 sq ft × ($65 + $18) = ~$99.6K/yr; it needs ~$830K+ sales to stay at 12%.

## Scorecard (weight in brackets)
| Factor | Score 1–5 |
|--------|-----------|
| Occupancy % at base-case sales (30%) | |
| Second-generation food space: grease trap, plumbing, prior food Certificate of Use (15%) | |
| TI allowance + free rent months (10%) | |
| Foot traffic / location score from `location-analytics` (25%) | |
| Lease flexibility: term, renewal caps, exit, personal guarantee (10%) | |
| Flood/insurance exposure (10%) | |

## Output
Ranked site table, occupancy % at low/base/high sales, and the deal-breakers. Send sales assumptions to `financial-analyst` and lease terms to `lease-negotiation`.
