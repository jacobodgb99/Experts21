---
name: pos-loyalty-systems
description: "Select and configure a café tech stack: POS, mobile ordering, loyalty, delivery integrations, payments, scheduling, Wi-Fi and security."
user-invocable: false
metadata:
  roster-id: S27
  project: miami-specialty-coffee
---
# POS, mobile ordering and loyalty systems

Budget: POS, Wi-Fi, security, audio $3K / $6K / $10K (docs/04, Estimates).

## Stack checklist
| Layer | Options to compare | Must-haves |
|-------|-------------------|------------|
| POS | Toast, Square, Clover, Lightspeed | Fast modifiers (milks, shots, sizes), bilingual receipts and screens, offline mode (storms), kitchen/bar display |
| Online / mobile order | Native POS ordering, specialty-coffee apps | Pickup times, throttling at peak, Apple/Google Pay |
| Loyalty | POS-native, specialty-coffee loyalty apps | Points or punch, segment offers for low season (see `crm-loyalty-campaigns`) |
| Delivery | Uber Eats, DoorDash | Fees 15–30%; optional for coffee; menu sync |
| Payments | Built into POS | Card fees ~2.5–3%; tips at checkout; contactless |
| Scheduling / payroll | 7shifts, Homebase, POS-native, PEO | Labor % vs. sales, tip pooling, overtime alerts (see `labor-scheduling`) |
| Inventory | POS-native or MarketMan-type tools | Recipe costing link (see `menu-engineering`) |
| Network | Business internet + LTE/5G failover | Separate guest Wi-Fi; PCI rules |
| Security | Cameras, alarm, safe | Remote viewing |

## Evaluation
Score each option on: total 3-year cost (hardware, software, processing), speed at the counter, integrations, bilingual support, offline handling, reporting. Run a demo with real peak scenarios.

## Data
Make sure sales by item, hour and channel, loyalty data and labor can be exported for `kpi-analytics`.
