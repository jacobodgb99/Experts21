---
name: bar-workflow
description: "Design espresso bar stations and drink-build sequences for peak throughput, fast ticket times and iced-first volume."
user-invocable: false
metadata:
  roster-id: S26
  project: miami-specialty-coffee
---
# Bar workflow and throughput design

Speed is a competitive weapon in Miami: ventanita customers expect coffee in seconds (docs/02).

## Targets (Estimates to validate)
- Ticket time: espresso/cafecito ≤ 60 s; latte/iced latte ≤ 2.5 min at peak; mobile orders ready by quoted time.
- Peak capacity: plan for 60–90 drinks/hour with 3 baristas on a 2–3 group machine.

## Station design
1. **Order/POS** (with a customer-facing screen) → 2. **Espresso** (grinders on one side, machine, knock box) → 3. **Milk/iced build** (fridge below, ice well, syrups within arm's reach) → 4. **Hand-off** (pickup shelf, lids, sleeves).
- Separate **cold bar** (cold brew taps, ice, matcha, tonics) so iced drinks don't wait for espresso.
- Batch prep at open: cold brew, syrups, sweet cream, *espuma* (whipped sugar for cafecito) for speed.
- Cafecito and colada: pre-measured sugar, fast espuma technique, colada cups ready.

## Analysis
- Map the steps of the top 10 drinks and count moves; remove crossings between stations.
- Model the queue at peak (7–10am): arrivals/hour vs. capacity; decide on a 2nd grinder, 3rd group or extra barista.
- Menu design affects speed: limit slow items at peak (pour-over, complex customizations).

## Output
Station diagram, drink-build cards for the top drinks, peak staffing positions (POS, bar, cold bar, floater) for `labor-scheduling`.
