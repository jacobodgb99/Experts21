---
name: location-analytics
description: "Analyze foot traffic, co-tenancy, parking, walkability, visibility and flood exposure for candidate Miami café sites."
user-invocable: false
metadata:
  roster-id: S09
  project: miami-specialty-coffee
---
# Foot-traffic and location analytics

## Candidate neighborhoods (docs/02, docs/03)
Saturated core: Wynwood, Brickell, South Beach. Emerging or under-served: Little River,
MiMo/Upper Eastside, Allapattah, North Beach, Westchester, Edgewater/Midtown. Affluent
residential: Coconut Grove, Coral Gables.

## What to score
| Factor | Evidence |
|--------|----------|
| Morning foot traffic (7–10am) | Placer.ai or broker data, manual counts (count 15 minutes at a time) |
| Anchors and co-tenancy | Offices, gyms, transit (Metrorail, Brightline, Metromover), residential towers |
| Visibility and access | Corner, frontage, signage, which side of the street gets morning commuters |
| Parking / drive-thru / walk-up window | Car dependence outside walkable cores |
| Competition within 0.5 mi | See `competitor-benchmarking` |
| Flood zone / storm exposure | FEMA flood maps, elevation (affects insurance; see `insurance-placement`) |
| Tourist vs. resident mix | Year-round stability vs. seasonal spikes |
| Trend | Rising or falling traffic (Wynwood rents rose while traffic fell, The Real Deal Dec 2025) |

## Output
A scored table per site (1–5 for each factor, weighted), plus estimated transactions/day for the
`financial-analyst`. Mark which inputs are measured and which are estimated.
