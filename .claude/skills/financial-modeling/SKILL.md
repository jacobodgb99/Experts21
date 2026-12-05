---
name: financial-modeling
description: "Build the café's 3-year monthly P&L, cash flow, break-even and scenario/sensitivity model with ramp-up and Miami seasonality."
user-invocable: false
metadata:
  roster-id: S39
  project: miami-specialty-coffee
---
# Financial modeling (P&L, cash flow, break-even, scenarios)

## Example unit economics (docs/05; assumptions)
Avg ticket $8.50 × 250 transactions/day × 360 days ≈ **$765K revenue**.
Rent + NNN ~$100K (13%) · labor 28% ~$214K · COGS 30% ~$230K · other opex 12% ~$92K → **~$129K (~17%)** before debt service and owner salary.
Break-even (rough): fixed ~$300K/yr, contribution margin ~65% → ~$460K/yr ≈ **~150 transactions/day**.

## Model structure
1. **Inputs sheet:** every assumption with source and quality (link to the assumption log).
2. **Revenue:** transactions/day × ticket × days; ramp curve (e.g. month 1 at 50% of steady state, reaching 100% by month 9–12); × monthly seasonality index (`seasonality-tourism`); channels (in-store, mobile, delivery, wholesale, retail beans).
3. **COGS** by category; **labor** from the schedule (`labor-scheduling`), plus payroll taxes ~10%; **occupancy** fixed with annual escalation; **other opex** (card fees ~2.5–3%, utilities, repairs, software, insurance, marketing).
4. **Cash flow:** capex, deposits, loan draws and repayments, working capital; monthly cash balance; minimum cash point.
5. **Outputs:** monthly and annual P&L, EBITDA, cash runway, payback period, ROI, DSCR for lenders.

## Scenarios and sensitivity
Low/base/high, plus a tornado chart on: transactions/day, ticket, rent, labor %, COGS %, ramp speed. State the **break-even** and the **minimum cash point** in every scenario.

## Rules
Use a spreadsheet or Python (pandas) with formulas, not hard-coded results; save to `deliverables/`. Keep inputs separate from calculations. Reconcile with `startup-budgeting`.
