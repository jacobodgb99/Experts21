---
name: seasonality-tourism
description: "Model Miami's high/low season, event calendar and tourism swings and their effect on café traffic, staffing, cash and marketing."
user-invocable: false
metadata:
  roster-id: S11
  project: miami-specialty-coffee
---
# Seasonality and tourism analysis

## Known pattern (docs/01)
- **High season:** about November to April: snowbirds, Art Basel (early Dec), boat show (Feb), Miami Music Week and spring break (Mar).
- **Low season:** about June to September: heat, rain, hurricane season (Jun–Nov), fewer tourists. Axios (May 2026) reported operators bracing for "another brutal summer slowdown".
- Tourism softened in late 2025 and early 2026 (GMCVB: February "a little softer"). Top source markets are Colombia, Brazil, UK, Canada, Mexico and NYC, so currency swings and travel policy matter.

## Default seasonality index (Estimate; replace with POS or operator data)
| Month | J | F | M | A | M | J | J | A | S | O | N | D |
|-------|---|---|---|---|---|---|---|---|---|---|---|---|
| Index (avg = 1.00) | 1.10 | 1.12 | 1.15 | 1.05 | 0.97 | 0.88 | 0.85 | 0.85 | 0.85 | 0.98 | 1.05 | 1.15 |

A resident-heavy site has a flatter curve; a tourist-heavy site (South Beach, Wynwood) has a steeper one. Adjust ±50% of the swing by location.

## Use it for
- Monthly revenue and cash flow (summer cash trough → size the working-capital reserve).
- Staffing levels by month; marketing calendar; opening date (open Oct–Jan, avoid summer).
