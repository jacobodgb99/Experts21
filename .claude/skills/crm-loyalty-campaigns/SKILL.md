---
name: crm-loyalty-campaigns
description: "Run café CRM, email/SMS and loyalty campaigns: segmented offers, low-season promotions, retention and win-back."
user-invocable: false
metadata:
  roster-id: S45
  project: miami-specialty-coffee
---
# CRM, email/SMS and loyalty campaigns

## Program design
- Loyalty in the POS or ordering app (see `pos-loyalty-systems`): e.g. every 10th drink free or points; birthday reward; tier for top regulars.
- Collect consent for email and SMS (TCPA rules for SMS: explicit opt-in, easy opt-out).

## Segments
New (1 visit) · regulars (weekly+) · lapsed (no visit in 30+ days) · neighbors/office workers · tourists (one-time; push beans and merch online) · B2B contacts.

## Campaign calendar
| When | Campaign |
|------|----------|
| Pre-opening | Waitlist → opening invite, free drink at soft opening |
| First 90 days | Welcome series; 2nd and 5th visit rewards |
| Low season (Jun–Sep) | "Beat the heat" iced specials, double points on slow dayparts, neighbor discounts, Miami Spice-style promos |
| High season | Tourist merch and beans, holiday gift cards, Art Basel specials |
| Always on | Win-back for lapsed customers; birthday; new seasonal menu |

## Measure
Repeat-visit rate, visits per member per month, campaign redemption, revenue per message, unsubscribe rate. Test one change at a time (A/B).
