---
name: labor-scheduling
description: "Match café staffing to dayparts and seasons to keep labor at 25–30% of revenue while meeting service-time targets."
user-invocable: false
metadata:
  roster-id: S37
  project: miami-specialty-coffee
---
# Labor scheduling and labor-cost optimization

## Targets (docs/05, docs/07)
- Labor including payroll taxes: **25–30% of revenue** (range 20–35%).
- Base case: ~450–550 labor hours/week, open ~7am–6pm, 7 days.

## Method
1. Forecast sales and transactions by hour from POS (or the model before opening) × the seasonality index (`seasonality-tourism`).
2. Convert to positions: e.g. <20 transactions/hr = 1–2 people; 20–45 = 3 (POS, bar, cold bar/floater); 45+ = 4 (Estimates; tune to `bar-workflow`).
3. Build the schedule: opening and closing leads, peak overlap 7–10am weekdays and 9am–1pm weekends, split shifts where staff agree.
4. Check: labor % for the week, overtime risk, minors' hour limits, breaks in the heat.
5. Adjust weekly; cut or add hours by mid-day using live sales.

## Levers
Cross-training, prep at slow times, a menu that limits slow drinks at peak, mobile-order throttling, a shorter summer schedule (later open or earlier close) if data supports it.

## Output
A weekly schedule template, labor-hours budget by month, and labor % forecast for `financial-analyst`.
