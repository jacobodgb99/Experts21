---
name: inventory-procurement
description: "Manage café inventory and procurement: par levels, ordering, waste tracking, supplier scorecards and backup suppliers."
user-invocable: false
metadata:
  roster-id: S34
  project: miami-specialty-coffee
---
# Inventory, procurement and vendor management

## Supplier categories
Coffee (roaster) · dairy and alt-milks · bakery/pastries · syrups and sauces · tea/matcha · cups, lids, straws, sleeves, bags · cleaning chemicals · smallwares · ice backup.
Opening inventory budget $5K / $8K / $12K (docs/04, Estimates).

## Par levels
`Par = (average daily use × days between deliveries) + safety stock`
- Safety stock higher during hurricane season (see `hurricane-continuity`) and for single-source items.
- Milk: short shelf life; daily or every-other-day delivery; track waste.
- Pastries: order to daypart sales; track sell-through and waste by item.

## Weekly routine
Count (same day/time) → compare to par → order → receive (check temps, quantities, prices) → log waste → calculate actual vs. theoretical usage (flags over-pouring and theft).

## Supplier scorecard
Price, quality, on-time %, fill rate, payment terms, responsiveness; review quarterly; keep a **backup supplier** for every critical item.

## Sustainability and cost
Compostable/recyclable packaging options (customers notice; check cost); reusable-cup discount; bulk buying for dry goods if storage allows.
