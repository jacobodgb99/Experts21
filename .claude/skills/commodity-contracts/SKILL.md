---
name: commodity-contracts
description: "Track arabica (ICE KC) prices and tariffs and negotiate fixed-price, volume and price-adjustment contracts with roasters and suppliers."
user-invocable: false
metadata:
  roster-id: S30
  project: miami-specialty-coffee
---
# Commodity price and supplier contract management

## Context (docs/05, docs/09 #7)
- Arabica futures were very volatile: tariffs on Brazil (up to 50%) in 2025 were removed in Nov 2025; prices ~$2.90–$4.10/lb in late 2025 and ~$3.20/lb in March 2026. **No late-2026 figure in the brief; check ICE or Trading Economics.**
- U.S. retail coffee prices up ~18% YoY (Jan 2026). Miami average regular coffee $4.18 (Aug 2025).
- Roasted specialty wholesale often ~$10–$18/lb (Estimate). A double shot (18–20 g) costs ~$0.40–$0.80. Milk, alt-milk, cups and lids often cost more than the coffee.

## Contract levers
- **Fixed price for 6–12 months** on the main blend, with an agreed volume.
- **Price-adjustment formula** tied to the "C" price (e.g. only adjust if KC moves ±15%).
- Volume tiers and rebates; payment terms (net 15–30).
- Equipment and training bundled in; exit terms if quality drops.
- For milk, alt-milk and cups: quarterly pricing, a second supplier ready.

## Monitoring
- Monthly: KC price, tariff news, supplier price notices.
- Recalculate drink costs when an input moves >10% and send to `menu-engineering` for a price review (quarterly at most, except emergencies).
