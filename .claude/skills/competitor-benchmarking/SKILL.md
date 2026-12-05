---
name: competitor-benchmarking
description: "Map competing cafés around a site, build price grids (latte, cold brew, cortadito), and track Miami coffee openings and closings."
user-invocable: false
metadata:
  roster-id: S10
  project: miami-specialty-coffee
---
# Competitor mapping and price benchmarking

## Known players (docs/03; verify current status)
- Local specialty: Panther (~6 cafés; closed Sunset Harbour Feb 2026 over rent), Per'La (Coral Gables), Naughty Coffee (downtown flagship, Jan 2026), Sunshine Coffee (North Beach), Cortadito Coffee House (Latin specialty; 4th location downtown), Pura Vida (wellness).
- Chains and entrants: Starbucks, Black Sheep (Coconut Grove → Doral, Miami Beach; drive-thru), The Coffee (Brazil; Wynwood Dec 2025), Crema Gourmet (25 locations), 27 Club Coffee (Wynwood 2026).
- Indirect: ventanitas and Cuban bakeries (Versailles, La Carreta, Sergio's, Café La Trova), bakeries, hotel cafés, gas stations, home brewing.

## Method
1. List every coffee seller within 0.5 mi (walkable) or 1 mi (car-oriented) of the site using Google Maps, Yelp and delivery apps.
2. Price grid: espresso/cafecito, cortadito, colada, latte (12 oz), oat latte, cold brew, matcha latte, croissant. Note drink sizes.
3. Note format (seats, drive-thru, window), hours, rating and review count, positioning, roaster.
4. Track signals: new openings, closures, lease news (Miami New Times "openings/closings", Eater, The Real Deal).

## Output
- Competitor table and price grid with date checked.
- Positioning map (price vs. specialty level, or speed vs. experience).
- Gaps: what nobody nearby does well. Test against the docs/03 hypotheses (Latin specialty, speed-first, iced-first, under-served neighborhood).
