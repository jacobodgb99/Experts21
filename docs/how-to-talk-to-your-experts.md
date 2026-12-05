# How to Talk to Your Experts

A practical guide to asking the Miami coffee shop expert team questions in Claude Code.
Open Claude Code in this project folder first; the agents and skills load automatically.

There are three ways to ask:

| You want… | Use | Who answers |
|-----------|-----|-------------|
| One combined answer from several experts | `/consult <question>` (or just ask in chat) | `expert-orchestrator` picks and coordinates the experts |
| A focused answer from one specialist | "Use the `<agent-name>` agent to …" | That one expert |
| A whole working session led by the team | `claude --agent expert-orchestrator` | The orchestrator runs as your main session |

---

## 1. Ask the whole team

### Option A: the `/consult` command (recommended)
Type `/consult` followed by your question:

```text
/consult Should we open our first café in Little River or Brickell, and how much money would we need to raise for each?
```

The orchestrator then:
1. reads the research in `docs/` and any earlier work in `deliverables/`;
2. picks the smallest set of experts that covers the question;
3. briefs them and runs them in parallel;
4. runs one follow-up round if experts disagree or flag handoffs to each other;
5. returns **one combined answer**: bottom line, recommendation, analysis by area, key numbers with sources, disagreements and how they were resolved, risks, next steps and open questions. It lists which experts it consulted.

### Option B: just ask in chat
`CLAUDE.md` tells the main conversation to hand multi-area project questions to the
orchestrator, so a plain question works too:

```text
What would it take to open by next November, and what could stop us?
```

To make sure it goes to the team, say so: *"Ask the expert team: …"* or *"Use the expert-orchestrator agent to …"*.

### Option C: run the orchestrator as your session
From a terminal in the project folder:

```bash
claude --agent expert-orchestrator
```

Every message in that session goes straight to the orchestrator. This is useful for a long
working session where you ask many related questions.

### Option D: one-off from the command line (no interactive session)

```bash
claude -p "/consult What is the minimum budget to open a walk-up coffee window in Miami, and what would we give up compared with a 30-seat café?"
```

---

## 2. Example prompts that bring several experts together

Each of these needs several experts to work together. The orchestrator decides the final
line-up; the **likely experts** are what the routing table (`.claude/skills/expert-routing/SKILL.md`)
suggests for that kind of question.

### Example 1: Choose a neighborhood
```text
/consult Compare Little River, Coconut Grove and Brickell for our first café. For each, estimate rent as a share of sales, likely transactions per day, nearby competition and flood or insurance exposure, then recommend one and tell me what would change your mind.
```
**Likely experts:** market-research-analyst, competitive-intelligence-analyst, real-estate-site-advisor, financial-analyst, insurance-risk-manager, engagement-lead (final call).
**You get:** a site comparison table, a recommendation with conditions, and the data still missing (e.g. foot-traffic counts, broker quotes).

### Example 2: Opening plan and timeline
```text
/consult Build a month-by-month plan from signing a lease to opening day, aiming to open before Art Basel next December. Include permits, build-out, equipment lead times, hiring and training, and the pre-opening marketing. Flag the critical path and the biggest delay risks.
```
**Likely experts:** permitting-compliance-specialist, cafe-architect-buildout-pm, equipment-bar-workflow-engineer, hr-workforce-advisor, pr-community-partnerships-manager, real-estate-site-advisor.
**You get:** a dated timeline, the critical path, and what to negotiate in the lease (e.g. permit contingency, free rent during build-out).

### Example 3: Concept, menu and price check
```text
/consult Design a launch menu built around specialty cafecito, colada and cortadito plus iced signatures. Price every drink against nearby competitors, show the cost per drink, and check that the menu hits our COGS target and can be made fast at the morning peak.
```
**Likely experts:** menu-beverage-developer, head-of-coffee, competitive-intelligence-analyst, equipment-bar-workflow-engineer, financial-analyst, brand-concept-strategist.
**You get:** a priced menu with cost per drink, a COGS roll-up, speed notes for the bar, and pricing risks (e.g. oat milk, coffee price swings).

### Example 4: Funding and go/no-go
```text
/consult We have $120K of our own money. Is that enough to open a mid-case café with an SBA loan? Show the total capital needed, a realistic funding structure, the first-year cash low point and break-even month, and give a go/no-go recommendation with the conditions attached.
```
**Likely experts:** financial-analyst, funding-capital-advisor, cafe-architect-buildout-pm, insurance-risk-manager, accountant-tax-advisor, engagement-lead.
**You get:** a capital stack, cash-flow highlights, loan repayment capacity, and a decision memo with conditions.

### Tips for good team prompts
- **State the decision** you're trying to make ("recommend one", "go/no-go", "what should we negotiate").
- **Give your constraints:** budget, timeline, neighborhoods, risk tolerance, anything already decided. The team treats location, concept and budget as *undecided* unless you say otherwise.
- **Ask for the format you want:** "a one-page memo", "a table", "under 300 words".
- **Control depth and cost:** each expert is a full agent run. Add "use at most 3 experts" or "keep it short" for quick checks; say "go deep" when you want more.
- **Build on earlier work:** long answers are saved in `deliverables/orchestrator/`, so you can follow up with "Using yesterday's site comparison, …".

---

## 3. Ask one specific expert

When the question clearly sits in one area, go straight to the specialist. Name the agent in your request:

```text
Use the financial-analyst agent to build a 3-year monthly P&L for the mid-case budget, with a summer slowdown, and tell me the break-even month.
```

More examples:

```text
Use the permitting-compliance-specialist agent to list every permit we need in the City of Miami, in order, with typical timelines and fees.
```
```text
Use the business-lease-attorney agent to review the attached LOI and list the clauses we should push back on.
```
```text
Use the head-of-coffee agent to shortlist three Miami roasters we could partner with and compare their likely terms.
```
```text
Use the digital-marketing-strategist agent to write two weeks of bilingual Instagram posts for our pre-opening build-out.
```

Every expert has a first name (see `docs/agent-brains.md`), so this works too:

```text
Ask Camila (head-of-coffee) which roasters we should cup first.
```

### Give an expert your documents
Drop files into the expert's knowledge folder, e.g. broker flyers into `knowledge/real-estate-site-advisor/` or roaster price lists into `knowledge/head-of-coffee/`. Put decisions every expert must respect (budget ceiling, chosen neighborhood) in `knowledge/shared/`. Agents read these folders before answering.

You can also run a whole session as one expert:

```bash
claude --agent financial-analyst
```

### Who to ask
| Topic | Agent |
|-------|-------|
| Go/no-go, overall plan, trade-offs | `engagement-lead` |
| Demand, customers, foot traffic, seasons | `market-research-analyst` |
| Competitors and their prices | `competitive-intelligence-analyst` |
| Concept, name, brand | `brand-concept-strategist` |
| Sites, rent, LOI terms | `real-estate-site-advisor` |
| Entity, lease, contracts | `business-lease-attorney` |
| Zoning, permits, licenses | `permitting-compliance-specialist` |
| Insurance, risks, hurricanes | `insurance-risk-manager` |
| Layout, build-out, contractors | `cafe-architect-buildout-pm` |
| Espresso equipment, bar speed | `equipment-bar-workflow-engineer` |
| POS, mobile order, loyalty tech | `technology-pos-specialist` |
| Beans, roaster, coffee quality | `head-of-coffee` |
| Menu, recipes, pricing | `menu-beverage-developer` |
| SOPs, daily operations, KPIs | `cafe-operations-manager` |
| Suppliers and inventory | `procurement-supply-chain-manager` |
| Pay, hiring, training, labor law | `hr-workforce-advisor` |
| Budget, P&L, break-even | `financial-analyst` |
| Loans and investors | `funding-capital-advisor` |
| Bookkeeping and taxes | `accountant-tax-advisor` |
| Social, reviews, email, loyalty | `digital-marketing-strategist` |
| Launch, press, events, partners | `pr-community-partnerships-manager` |
| Catering, wholesale, office and hotel deals | `wholesale-b2b-developer` |

Each expert answers in the same format: **bottom line, analysis, assumptions, risks, handoffs, confidence**.
If an expert lists **handoffs** (questions for other experts), take them to `/consult` or to the named expert.

---

## 4. Improve or grow the team

```text
Use the team-architect agent to add a sustainability and packaging expert, reusing existing skills where possible.
```
```text
Use the team-architect agent to update every skill that cites the Florida minimum wage once the 2028 rate is announced.
```

The team architect updates the agent and skill files, the routing table, `docs/expert-roster.md` and
`CLAUDE.md`, then runs the validation check.

---

## Good to know
- Answers cite `docs/` or web sources with a quality label (High / Medium / Low / Estimate). Many numbers are still estimates; check them against real quotes before relying on them.
- Legal, tax, insurance and financial answers are general guidance, not professional advice.
- Saved work lives in `deliverables/`; shared assumptions live in `deliverables/assumption-log.md`.
