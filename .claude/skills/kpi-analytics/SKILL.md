---
name: kpi-analytics
description: "Build café KPI dashboards: sales by daypart, transactions vs break-even, average ticket, labor %, COGS %, waste, loyalty retention."
user-invocable: false
metadata:
  roster-id: S28
  project: miami-specialty-coffee
---
# Data and KPI analytics

## Core KPIs
| KPI | Target / reference (docs/05) | Frequency |
|-----|------------------------------|-----------|
| Transactions/day | Break-even ~150 at $8.50 avg ticket (example model) | Daily |
| Average ticket | $8.50 (assumption) | Daily |
| Sales by hour/daypart | Peak 7–10am weekdays, 9am–1pm weekends | Weekly |
| Labor % of sales | 25–30% | Weekly |
| COGS % | 25–35% | Weekly/monthly |
| Occupancy % | ≤10–12% healthy | Monthly |
| Waste % (milk, pastries) | Track and reduce | Weekly |
| Ticket time at peak | ≤2.5 min latte | Weekly sample |
| Loyalty members, repeat rate | Grow monthly | Monthly |
| Food attach rate | % tickets with food | Weekly |
| Review rating and count | Google, Yelp | Weekly |
| Prime cost (COGS + labor) | ≤60–65% | Monthly |

## Rules
- Compare against the seasonality index (`seasonality-tourism`); don't read a summer dip as a failure.
- Show trends (week over week, same week last year once available), not single numbers.
- Every dashboard has an "action" line: what to change because of this number.
- Before opening, define targets; after opening, compare actuals to the financial model.
