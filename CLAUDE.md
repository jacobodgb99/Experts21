# Experts21: Miami Specialty Coffee Shop Expert Team

This project is a team of AI expert agents that advises a consultant on opening an
independent specialty coffee shop in Miami, Florida. Everything lives inside this repository:

| Path | What it is |
|------|------------|
| `docs/` | Research brief (Dec 2026): market, customers, competitors, costs, permits, staffing, marketing, risks, sources. **The team's shared knowledge base.** |
| `docs/expert-roster.md` | Design of the team: roles, skills, and which agents use each skill |
| `.claude/agents/` | 24 subagents: 22 experts + `expert-orchestrator` + `team-architect` |
| `.claude/skills/` | 53 skills: 48 expert skills + 5 team skills (`expert-routing`, `consult`, `agent-authoring`, `skill-authoring`, `team-validation`) |
| `knowledge/` | One folder per agent (`knowledge/<agent-name>/`) plus `knowledge/shared/`: client documents each agent reads **before answering** |
| `docs/agent-brains.md` | Each agent's model (brain), first name, voice and working style, with reasons |
| `deliverables/` | Where agents save models, plans, combined answers and the assumption log |
| `web/` + `netlify.toml` | React web app (Netlify) to chat with any agent or the whole team; reads agents, skills, `knowledge/` and `docs/` at build time. See `web/README.md` |

## How to use the team
Example prompts: `docs/how-to-talk-to-your-experts.md`.

1. **Ask the whole team:** `/consult <question>`. The `expert-orchestrator` picks the
   right experts, briefs them, runs them in parallel, has them resolve handoffs and
   conflicts, and returns one combined answer.
   Example: `/consult Should we open in Little River or Brickell, and how much would we need to raise?`
2. **Just ask in chat.** The main conversation delegates to `expert-orchestrator` for multi-area
   questions, or to one expert when the question clearly sits in their lane.
3. **Call one expert directly:** "Use the financial-analyst agent to build a 3-year P&L for the mid case."
4. **Run the orchestrator as the session agent:** `claude --agent expert-orchestrator`.
5. **Grow or improve the team:** "Use the team-architect agent to add a sustainability expert",
   or "…tighten the menu-beverage-developer's pricing guidance".

**Instruction for the main conversation:** for questions about this coffee shop project, delegate
to `expert-orchestrator` when more than one area is involved or the right expert is unclear;
delegate straight to a single expert when the question is clearly in one lane; answer directly
only for simple facts already in `docs/` or questions about how this repository works.

## The team
Agents have first names, so "Ask Camila…" means `head-of-coffee`. Brains: opus for strategy, legal, risk and finance judgment; sonnet for specialist work; haiku for fast lookups (details in `docs/agent-brains.md`).

| Group | Agent | Name | Brain | Role |
|-------|-------|------|-------|------|
| Coordination | `expert-orchestrator` | Marisol | opus | Routes any question to the right experts and merges their work into one answer |
| Coordination | `team-architect` | Theo | opus | Meta agent: creates and improves agents and skills, keeps wiring and docs in sync |
| Strategy | `engagement-lead` | Victoria | opus | Go/no-go, project plan, cross-area trade-offs, decision memos |
| Strategy | `market-research-analyst` | Priya | sonnet | Demand, segments, foot traffic, tourism, seasonality |
| Strategy | `competitive-intelligence-analyst` | Diego | haiku | Competitor maps, price grids, openings and closings |
| Strategy | `brand-concept-strategist` | Luna | sonnet | Concept, name, positioning, brand identity |
| Real estate & legal | `real-estate-site-advisor` | Frank | opus | Sites, rent, occupancy cost, LOI terms |
| Real estate & legal | `business-lease-attorney` | Eleanor | opus | Entity, lease review, contracts, trademarks (Florida law) |
| Real estate & legal | `permitting-compliance-specialist` | Raúl | sonnet | Zoning, permits, Certificate of Use, DERM, DBPR, tax receipts |
| Real estate & legal | `insurance-risk-manager` | Grace | opus | Risk register, insurance, hurricane continuity |
| Design & tech | `cafe-architect-buildout-pm` | Andrés | sonnet | Layout, code, build-out budget and schedule |
| Design & tech | `equipment-bar-workflow-engineer` | Kenji | sonnet | Espresso equipment, bar layout, throughput |
| Design & tech | `technology-pos-specialist` | Zoe | haiku | POS, mobile order, loyalty, dashboards |
| Product & ops | `head-of-coffee` | Camila | sonnet | Roaster partner, beans, quality, coffee price risk |
| Product & ops | `menu-beverage-developer` | Nico | sonnet | Menu, recipes, costing, pricing |
| Product & ops | `cafe-operations-manager` | Rosa | sonnet | SOPs, KPIs, daily operations |
| Product & ops | `procurement-supply-chain-manager` | Omar | haiku | Suppliers, inventory, backup supply |
| Product & ops | `hr-workforce-advisor` | Denise | sonnet | Pay, tip pool, hiring, training, labor law |
| Finance | `financial-analyst` | Samuel | opus | Budget, P&L, break-even, scenarios |
| Finance | `funding-capital-advisor` | Ingrid | opus | SBA loans, investors, capital stack |
| Finance | `accountant-tax-advisor` | Walter | opus | Bookkeeping, sales and payroll tax, compliance calendar |
| Marketing | `digital-marketing-strategist` | Jade | sonnet | Social, Google profile, reviews, email/SMS, loyalty |
| Marketing | `pr-community-partnerships-manager` | Tomás | sonnet | Launch, pop-ups, press, partnerships |
| Marketing | `wholesale-b2b-developer` | Bianca | sonnet | Catering, office and hotel programs, wholesale, merch |

## How it works
- **Hub and spoke.** Only `expert-orchestrator` has the `Agent` tool. Experts never call each
  other; they list **Handoffs** in their answer, and the orchestrator routes those in a second round.
- **Preloaded skills.** Each agent's `skills:` list is injected in full at startup. Every agent
  preloads `research-brief` (docs index + the standard expert response format) and, except the
  meta agent, `assumption-tracking`. Expert skills are `user-invocable: false`, so they stay out of
  the `/` menu but remain available to Claude and the agents.
- **Knowledge first.** Every agent reads `knowledge/shared/` and `knowledge/<its-name>/` before answering and prefers those files over `docs/` when they are newer. Drop client documents (quotes, listings, contracts, notes) there.
- **Standard expert response:** headed `<First name> (<agent-name>)`; bottom line, analysis, assumptions, risks, handoffs, confidence.
- **Assumptions** go in `deliverables/assumption-log.md`; long outputs go in `deliverables/<agent-name>/`.

## Rules for everyone working in this repo
- Numbers come from `docs/` or a cited source, with a quality label (High / Medium / Low / Estimate).
  Never invent figures. The research is dated December 2026: flag anything likely stale.
- Location, concept and budget are **not decided** until the user says so.
- Legal, tax, insurance and financial content is general guidance, not professional advice.
- The web app (`web/`) is rebuilt from the repo on every deploy; `web/scripts/build-team.mjs` parses each agent's `**Name:**`, `**Voice:**` and `**Working style:**` lines, so keep that format.
- After changing anything in `.claude/agents/` or `.claude/skills/`, run
  `python3 .claude/skills/team-validation/scripts/validate_team.py` and keep `docs/expert-roster.md`,
  `docs/agent-brains.md`, the `knowledge/` folders, the `expert-routing` table and the team table above in sync (the `team-architect` agent does this).
