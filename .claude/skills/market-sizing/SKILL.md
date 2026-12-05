---
name: market-sizing
description: "Estimate addressable demand for a Miami specialty coffee shop or channel from population, income, tourism and coffee-spend data."
user-invocable: false
metadata:
  roster-id: S07
  project: miami-specialty-coffee
---
# Market sizing and demand modeling

## Base data (docs/01, docs/02)
- Miami-Dade population ~2.80M (Jul 2025), +3.7% since 2020; median household income $71,753 (Census, High).
- ~28.3M visitors and ~$23B visitor spending in 2025 (GMCVB via press, Medium).
- Florida coffee and snack shops ~$3.7B revenue in 2026 (IBISWorld, Medium; includes non-specialty).
- Average Miami regular hot coffee $4.18 (Aug 2025, Toast via Axios, Medium).

## Method (both ways, then compare)
1. **Top-down:** population in the trade area (0.5–1 mile walkable, 3–5 min drive) × share who buy coffee out of home × visits per week × specialty share × capture rate.
2. **Bottom-up:** foot traffic past the site × conversion rate × average ticket; or comparable cafés' transactions per day.
3. Add tourists as a separate layer (hotel rooms nearby × occupancy × capture), and keep it apart from the resident base.
4. Show low/base/high scenarios and the 2–3 inputs that drive the result.

## Output
- Trade-area demand (cups/day and $/year), expected capture, implied transactions per day.
- Compare with break-even (~150 transactions/day at $8.50 in the docs/05 example model).
- Name every input's source and quality; flag the weakest input.
