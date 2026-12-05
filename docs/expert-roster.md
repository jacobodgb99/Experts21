# Expert Roster: Miami Specialty Coffee Shop

The advisory team a consultant needs for this project. Each role will become an agent,
and the skills below are the capabilities those agents need. Roles and skills come
from the research in this folder; each role lists the docs it relies on most.

- **Part 1:** the experts (agent roles), each with a one-line job description.
- **Part 2:** the skills, each with the agents that use it. Many skills are shared.
- **Part 3:** each agent's skill set, for building the agents.
- **Part 4:** how each role and skill maps to files in `.claude/agents/` and `.claude/skills/`.

---

## Part 1: Expert agents

### Strategy and leadership
| ID | Expert | One-line job description | Key docs |
|----|--------|--------------------------|----------|
| A01 | **Engagement Lead (Orchestrator)** | Turns the client's goals into workstreams, routes questions to the right experts, resolves conflicts between their advice, and owns the final go/no-go recommendation. | [README](README.md), all |
| A02 | **Market & Customer Research Analyst** | Sizes demand in Miami, defines and ranks customer segments, and measures foot traffic, tourism and seasonality for each candidate neighborhood. | [01](01-market-overview.md), [02](02-target-customers.md) |
| A03 | **Competitive Intelligence Analyst** | Maps specialty cafés, chains and ventanitas around each site, tracks openings and closings, and builds price grids to find positioning gaps. | [03](03-competitors.md) |
| A04 | **Brand & Concept Strategist** | Defines the café's concept, name, story and Latin-specialty positioning so it stands out from both cafecito windows and $7 latte bars. | [02](02-target-customers.md), [03](03-competitors.md), [08](08-marketing.md) |

### Real estate, legal and compliance
| ID | Expert | One-line job description | Key docs |
|----|--------|--------------------------|----------|
| A05 | **Commercial Real Estate & Site Selection Advisor** | Finds and scores sites (rent, NNN, foot traffic, parking, flood zone, second-generation status) and negotiates LOIs with tenant-improvement allowance, free rent and permit contingencies. | [05](05-operating-costs.md), [09](09-risks.md) |
| A06 | **Business & Lease Attorney** | Sets up the business entity, reviews the lease (personal guarantee, exit and renewal clauses), and drafts vendor, employment and partnership contracts under Florida law. | [04](04-startup-costs.md), [09](09-risks.md) |
| A07 | **Permitting & Regulatory Compliance Specialist** | Runs the critical path through zoning, building permits, Certificate of Use, DERM/grease trap, the DBPR food license, business tax receipts, and the sidewalk café and alcohol permits. | [06](06-permits-and-licenses.md) |
| A08 | **Insurance & Risk Manager** | Keeps the risk register up to date and arranges property, flood, business-interruption, liability and workers' comp coverage, including named-storm deductibles and the hurricane plan. | [05](05-operating-costs.md), [09](09-risks.md) |

### Design, build and technical
| ID | Expert | One-line job description | Key docs |
|----|--------|--------------------------|----------|
| A09 | **Café Architect & Build-out Project Manager** | Designs the space (layout, ADA, hurricane-rated storefront, photogenic Miami look) and manages the contractor bids, schedule and budget through to inspections. | [04](04-startup-costs.md), [06](06-permits-and-licenses.md) |
| A10 | **Coffee Equipment & Bar Workflow Engineer** | Specifies espresso machines, grinders, brewers, ice and refrigeration, and designs a bar layout fast enough for ventanita-style speed and iced-first volume. | [04](04-startup-costs.md), [02](02-target-customers.md) |
| A11 | **Technology & POS Systems Specialist** | Chooses and connects the POS, mobile ordering, loyalty, scheduling, payments, Wi-Fi and analytics stack, with bilingual setups for customers and staff. | [04](04-startup-costs.md), [08](08-marketing.md) |

### Product and operations
| ID | Expert | One-line job description | Key docs |
|----|--------|--------------------------|----------|
| A12 | **Head of Coffee (Sourcing & Roasting Specialist)** | Picks the roaster partner or roasting strategy, sources Latin American specialty beans, locks in contracts that absorb green coffee price swings, and sets quality standards. | [03](03-competitors.md), [05](05-operating-costs.md) |
| A13 | **Menu & Beverage Development Specialist** | Builds and prices a menu of specialty cafecito, colada, cortadito, iced signatures, matcha and food, with recipe costing that hits COGS targets. | [02](02-target-customers.md), [05](05-operating-costs.md) |
| A14 | **Café Operations Manager** | Writes SOPs for opening, closing, service, food safety and cleaning, and sets the operating KPIs (ticket times, waste, transactions per day vs. break-even). | [05](05-operating-costs.md), [07](07-staffing.md) |
| A15 | **Procurement & Supply Chain Manager** | Sources and negotiates milk, alt-milks, pastries, cups, lids and smallwares, manages par levels, and lines up backup suppliers for hurricane disruptions. | [05](05-operating-costs.md), [09](09-risks.md) |
| A16 | **HR & Workforce Advisor** | Designs the org chart, pay and tip-pool policy, hiring pipeline, barista training plan and labor-law compliance ($15 minimum wage, E-Verify, workers' comp). | [07](07-staffing.md) |

### Finance
| ID | Expert | One-line job description | Key docs |
|----|--------|--------------------------|----------|
| A17 | **Financial Analyst (FP&A)** | Builds the startup budget, 3-year P&L with seasonality, break-even and scenarios, and tests every site and concept against unit economics. | [04](04-startup-costs.md), [05](05-operating-costs.md) |
| A18 | **Funding & Capital Advisor** | Structures the capital stack (owner equity, SBA 7(a)/504, investors, equipment leasing), prepares lender packages and sizes the working-capital reserve. | [04](04-startup-costs.md) |
| A19 | **Accountant & Tax Advisor** | Sets up bookkeeping, sales tax (7% in Miami-Dade), payroll and reemployment tax, depreciation of the build-out, and the annual tax-receipt calendar. | [06](06-permits-and-licenses.md), [07](07-staffing.md) |

### Marketing and growth
| ID | Expert | One-line job description | Key docs |
|----|--------|--------------------------|----------|
| A20 | **Digital Marketing & Social Media Strategist** | Runs the bilingual Instagram/TikTok, Google Business Profile, reviews, email/SMS and loyalty campaigns, including the low-season playbook. | [08](08-marketing.md) |
| A21 | **PR, Community & Partnerships Manager** | Plans pop-ups, the launch and grand opening, press and creator outreach, and partnerships with bakeries, gyms, hotels, offices and residential buildings. | [08](08-marketing.md), [02](02-target-customers.md) |
| A22 | **Wholesale & B2B Revenue Developer** | Builds steady off-premise revenue (office coffee, catering, hotel programs, retail beans, merch) to offset seasonality. | [08](08-marketing.md), [09](09-risks.md) |

**Total: 22 expert agents.** If you need a smaller team, merge A03 into A02, A15 into
A14, A22 into A21 and A19 into A17, which leaves 18.

---

## Part 2: Skills, and the agents that use each

Skills are grouped by domain. **Used by** lists the agent IDs from Part 1.

### Core and cross-cutting skills
| ID | Skill | What it does | Used by |
|----|-------|--------------|---------|
| S01 | **Research brief reader** | Loads and cites the `docs/` research, separates sourced facts from estimates, and flags data that may be out of date. | **All (A01–A22)** |
| S02 | **Web & local-source research** | Searches news, government sites, listings and review sites for current Miami data and cites sources with a quality rating. | A02, A03, A05, A07, A08, A12, A15, A16, A18, A20, A21 |
| S03 | **Assumption & open-question tracker** | Records every assumption with its source and confidence, and works through the "Open questions" lists in the docs. | All (A01–A22) |
| S04 | **Bilingual (English/Spanish) communication** | Writes and reviews customer-facing and staff-facing content in both languages, with cultural fluency for Miami. | A04, A13, A14, A16, A20, A21 |
| S05 | **Multi-agent orchestration & synthesis** | Splits work across agents, merges their outputs, settles conflicts and produces decision memos. | A01 |
| S06 | **Executive reporting & decision memos** | Turns analysis into clear recommendations with options, trade-offs and next steps. | A01, A05, A08, A17, A18 |

### Market and strategy skills
| ID | Skill | What it does | Used by |
|----|-------|--------------|---------|
| S07 | **Market sizing & demand modeling** | Estimates addressable demand from population, income, tourism and coffee-spend data. | A02, A17, A22 |
| S08 | **Customer segmentation & persona building** | Defines segments (professionals, Latin coffee loyalists, tourists, wellness crowd, students) with needs and price tolerance. | A02, A04, A13, A20 |
| S09 | **Foot-traffic & location analytics** | Interprets Placer.ai/broker traffic data, co-tenancy, parking and walkability for each site. | A02, A05 |
| S10 | **Competitor mapping & price benchmarking** | Builds radius maps and price grids (latte, cold brew, cortadito) and tracks openings and closings. | A03, A05, A13 |
| S11 | **Seasonality & tourism analysis** | Models high and low season (Nov–Apr vs. Jun–Sep), events (Art Basel, spring break) and tourism swings. | A02, A17, A20, A21, A22 |
| S12 | **Brand positioning & concept design** | Defines differentiation, brand story, naming and visual identity. | A04, A09, A20 |

### Real estate, legal and compliance skills
| ID | Skill | What it does | Used by |
|----|-------|--------------|---------|
| S13 | **Site scoring & lease economics** | Scores sites on rent + NNN as a share of projected sales (target ≤12%), tenant-improvement allowance, free rent and second-generation status. | A05, A17 |
| S14 | **Lease review & negotiation** | Reviews and negotiates LOI and lease clauses: permit contingency, rent abatement, personal guarantee, renewal caps, exit. | A05, A06 |
| S15 | **Florida business & contract law** | Entity formation (Sunbiz), contracts, IP and trademark basics, vendor and employment agreements. | A06, A16, A22 |
| S16 | **Miami-Dade permitting navigation** | Knows the zoning (Miami 21), building, Certificate of Use, fire, DERM/grease trap, business tax receipts and sidewalk café processes, and their order. | A07, A09, A05 |
| S17 | **Food safety & DBPR compliance** | DBPR plan review, licensing and inspections, food manager and handler certification, health-code SOPs. | A07, A13, A14, A16 |
| S18 | **Alcohol licensing (2COP)** | Assesses the beer-and-wine option: zoning and distance rules, licensing and insurance impact. | A07, A06, A08 |
| S19 | **Risk assessment & register management** | Scores likelihood × impact, assigns owners and tracks risk signals over time. | A08, A01, A17 |
| S20 | **Commercial insurance placement** | Compares quotes for property, flood, business interruption, GL, workers' comp and liquor coverage; checks named-storm deductibles. | A08, A06 |
| S21 | **Hurricane & business-continuity planning** | Hurricane prep, backup power for refrigeration, storm closures, supply backups and reopening. | A08, A14, A15, A09 |

### Design, build and technical skills
| ID | Skill | What it does | Used by |
|----|-------|--------------|---------|
| S22 | **Café layout & space planning** | Plans front- and back-of-house flow, seating counts (which affect license fees), ADA, and a walk-up window or drive-thru. | A09, A10, A14 |
| S23 | **Construction budgeting & bid comparison** | Compares contractor bids, builds the build-out budget and schedule, and controls change orders. | A09, A17 |
| S24 | **Florida building code & hurricane-rated construction** | Wind-load, impact glazing, flood elevation and MEP requirements for food-service build-outs. | A09, A07, A08 |
| S25 | **Espresso & coffee equipment specification** | Picks machines, grinders, brewers, water filtration, ice and refrigeration; leasing and service contracts. | A10, A12, A15 |
| S26 | **Bar workflow & throughput design** | Designs stations and drink-build sequences for peak speed (target ticket times) and iced-first volume. | A10, A14, A13 |
| S27 | **POS, mobile ordering & loyalty systems** | Selects and configures Toast/Square-type stacks, online ordering, loyalty and delivery integrations. | A11, A20, A14 |
| S28 | **Data & KPI analytics** | Builds dashboards: sales by daypart, transactions vs. break-even, labor %, COGS %, loyalty retention. | A11, A14, A17, A20 |

### Product and operations skills
| ID | Skill | What it does | Used by |
|----|-------|--------------|---------|
| S29 | **Specialty coffee sourcing & quality (SCA standards)** | Origins, roast profiles, cupping, extraction standards and roaster partner evaluation. | A12, A13, A10 |
| S30 | **Commodity price & supplier contract management** | Tracks arabica (ICE "KC") prices and tariffs; negotiates fixed-price and volume contracts. | A12, A15, A17 |
| S31 | **Menu engineering & recipe costing** | Costs every recipe, sets prices against competitor grids and COGS targets, and plans high-margin signatures. | A13, A17, A12 |
| S32 | **Latin & Cuban coffee tradition expertise** | Authentic cafecito, colada and cortadito preparation and the culture around them, reinterpreted at specialty quality. | A13, A12, A04, A21 |
| S33 | **SOP & operations manual writing** | Opening and closing checklists, service standards, cleaning, inventory and cash handling. | A14, A16, A10 |
| S34 | **Inventory, procurement & vendor management** | Par levels, ordering, waste tracking, supplier scorecards and backup suppliers. | A15, A14, A12 |

### People skills
| ID | Skill | What it does | Used by |
|----|-------|--------------|---------|
| S35 | **Florida employment law & wage compliance** | $15 minimum wage, $11.98 tipped rate and tip credit, tip pools, FLSA overtime, minors, E-Verify (25+ employees), workers' comp, posters. | A16, A06, A19 |
| S36 | **Hiring, training & retention design** | Job ads, interview kits, barista training curriculum, career paths, culture. | A16, A14 |
| S37 | **Labor scheduling & labor-cost optimization** | Matches staffing to dayparts and seasons to keep labor at 25–30% of revenue. | A16, A14, A17 |

### Finance skills
| ID | Skill | What it does | Used by |
|----|-------|--------------|---------|
| S38 | **Startup budgeting & capex planning** | Builds the low/mid/high startup budget and the working-capital reserve. | A17, A18, A09 |
| S39 | **Financial modeling (P&L, cash flow, break-even, scenarios)** | 3-year monthly model with ramp-up, seasonality and sensitivity analysis. | A17, A18, A01, A05 |
| S40 | **Small-business financing (SBA, equity, equipment leasing)** | Compares capital options, prepares loan applications and investor materials. | A18, A17, A06 |
| S41 | **Bookkeeping, sales & payroll tax** | Chart of accounts, 7% sales tax filings, payroll and reemployment tax, depreciation. | A19, A17 |
| S42 | **Regulatory fee & renewal calendar** | Tracks the DBPR license, City and County business tax receipts (Sept 30 expiry), insurance renewals and permit deadlines. | A19, A07, A08 |

### Marketing and growth skills
| ID | Skill | What it does | Used by |
|----|-------|--------------|---------|
| S43 | **Social media content strategy** | Bilingual Instagram/TikTok calendars, behind-the-scenes and drink content, creator collaborations. | A20, A21, A04 |
| S44 | **Local SEO & review management** | Google Business Profile, "coffee near me" ranking, responding to reviews. | A20, A11 |
| S45 | **CRM, email/SMS & loyalty campaigns** | Segmented offers, low-season promotions, retention campaigns. | A20, A11, A22 |
| S46 | **PR, media & influencer relations** | Pitches to Miami New Times, Eater Miami, The Infatuation, Time Out Miami and others; press and creator previews. | A21, A04 |
| S47 | **Event & pop-up planning** | Pop-ups, soft and grand openings, cuppings, latte-art throwdowns, community events. | A21, A20, A14 |
| S48 | **Partnership & B2B sales** | Hotel, office, gym and residential-building partnerships; wholesale and catering pipeline. | A22, A21, A12 |

**Total: 48 skills.**

---

## Part 3: Each agent's skill set (for building the agents)

| Agent | Skills |
|-------|--------|
| A01 Engagement Lead | S01, S03, S05, S06, S19, S39 |
| A02 Market & Customer Research Analyst | S01, S02, S03, S07, S08, S09, S11 |
| A03 Competitive Intelligence Analyst | S01, S02, S03, S10 |
| A04 Brand & Concept Strategist | S01, S03, S04, S08, S12, S32, S43, S46 |
| A05 Real Estate & Site Selection Advisor | S01, S02, S03, S06, S09, S10, S13, S14, S16, S39 |
| A06 Business & Lease Attorney | S01, S03, S14, S15, S18, S20, S35, S40 |
| A07 Permitting & Compliance Specialist | S01, S02, S03, S16, S17, S18, S24, S42 |
| A08 Insurance & Risk Manager | S01, S02, S03, S06, S18, S19, S20, S21, S24, S42 |
| A09 Architect & Build-out PM | S01, S03, S12, S16, S21, S22, S23, S24, S38 |
| A10 Equipment & Bar Workflow Engineer | S01, S03, S22, S25, S26, S29, S33 |
| A11 Technology & POS Specialist | S01, S03, S27, S28, S44, S45 |
| A12 Head of Coffee | S01, S02, S03, S25, S29, S30, S31, S32, S34, S48 |
| A13 Menu & Beverage Developer | S01, S03, S04, S08, S10, S17, S26, S29, S31, S32 |
| A14 Café Operations Manager | S01, S03, S04, S17, S21, S22, S26, S27, S28, S33, S34, S36, S37, S47 |
| A15 Procurement & Supply Chain Manager | S01, S02, S03, S21, S25, S30, S34 |
| A16 HR & Workforce Advisor | S01, S02, S03, S04, S15, S17, S33, S35, S36, S37 |
| A17 Financial Analyst (FP&A) | S01, S03, S06, S07, S11, S13, S19, S23, S28, S30, S31, S37, S38, S39, S40, S41 |
| A18 Funding & Capital Advisor | S01, S02, S03, S06, S38, S39, S40 |
| A19 Accountant & Tax Advisor | S01, S03, S35, S41, S42 |
| A20 Digital Marketing Strategist | S01, S02, S03, S04, S08, S11, S12, S27, S28, S43, S44, S45, S47 |
| A21 PR, Community & Partnerships Manager | S01, S02, S03, S04, S11, S32, S43, S46, S47, S48 |
| A22 Wholesale & B2B Developer | S01, S03, S07, S11, S15, S45, S48 |

### Most widely shared skills
These are the best candidates to build first as reusable skill modules:
1. **S01 Research brief reader** and **S03 Assumption tracker**: all 22 agents.
2. **S02 Web & local-source research**: 11 agents.
3. **S04 Bilingual communication**: 6 agents.
4. **S06 Executive reporting & decision memos** and **S11 Seasonality & tourism analysis**: 5 agents each.
5. **S08 Customer segmentation**, **S17 Food safety & DBPR compliance**, **S21 Hurricane & business-continuity planning**, **S28 Data & KPI analytics**, **S32 Latin & Cuban coffee tradition**, **S39 Financial modeling**: 4 agents each.

---

## Part 4: Implementation (Claude Code)

The roster is built as Claude Code project subagents and skills. See `CLAUDE.md` for how to use the team.

### Agents (`.claude/agents/<name>.md`)

| ID | Agent file | Preloaded skills |
|----|------------|------------------|
| A01 | `engagement-lead` | 6 |
| A02 | `market-research-analyst` | 7 |
| A03 | `competitive-intelligence-analyst` | 4 |
| A04 | `brand-concept-strategist` | 8 |
| A05 | `real-estate-site-advisor` | 10 |
| A06 | `business-lease-attorney` | 8 |
| A07 | `permitting-compliance-specialist` | 8 |
| A08 | `insurance-risk-manager` | 10 |
| A09 | `cafe-architect-buildout-pm` | 9 |
| A10 | `equipment-bar-workflow-engineer` | 7 |
| A11 | `technology-pos-specialist` | 6 |
| A12 | `head-of-coffee` | 10 |
| A13 | `menu-beverage-developer` | 10 |
| A14 | `cafe-operations-manager` | 14 |
| A15 | `procurement-supply-chain-manager` | 7 |
| A16 | `hr-workforce-advisor` | 10 |
| A17 | `financial-analyst` | 16 |
| A18 | `funding-capital-advisor` | 7 |
| A19 | `accountant-tax-advisor` | 5 |
| A20 | `digital-marketing-strategist` | 13 |
| A21 | `pr-community-partnerships-manager` | 10 |
| A22 | `wholesale-b2b-developer` | 7 |
| X-A1 | `expert-orchestrator` | 5: research-brief, assumption-tracking, expert-routing, multi-agent-synthesis, decision-memos. The only agent with the `Agent` tool |
| X-A2 | `team-architect` | 5: research-brief, agent-authoring, skill-authoring, team-validation, expert-routing. Meta agent |

### Skills (`.claude/skills/<name>/SKILL.md`)

| ID | Skill directory |
|----|-----------------|
| S01 | `research-brief` |
| S02 | `local-web-research` |
| S03 | `assumption-tracking` |
| S04 | `bilingual-communication` |
| S05 | `multi-agent-synthesis` |
| S06 | `decision-memos` |
| S07 | `market-sizing` |
| S08 | `customer-segmentation` |
| S09 | `location-analytics` |
| S10 | `competitor-benchmarking` |
| S11 | `seasonality-tourism` |
| S12 | `brand-positioning` |
| S13 | `site-scoring` |
| S14 | `lease-negotiation` |
| S15 | `florida-business-law` |
| S16 | `miami-permitting` |
| S17 | `food-safety-dbpr` |
| S18 | `alcohol-licensing` |
| S19 | `risk-register` |
| S20 | `insurance-placement` |
| S21 | `hurricane-continuity` |
| S22 | `cafe-layout` |
| S23 | `construction-budgeting` |
| S24 | `florida-building-code` |
| S25 | `coffee-equipment` |
| S26 | `bar-workflow` |
| S27 | `pos-loyalty-systems` |
| S28 | `kpi-analytics` |
| S29 | `specialty-coffee-sourcing` |
| S30 | `commodity-contracts` |
| S31 | `menu-engineering` |
| S32 | `latin-coffee-tradition` |
| S33 | `sop-writing` |
| S34 | `inventory-procurement` |
| S35 | `florida-employment-law` |
| S36 | `hiring-training` |
| S37 | `labor-scheduling` |
| S38 | `startup-budgeting` |
| S39 | `financial-modeling` |
| S40 | `small-business-financing` |
| S41 | `bookkeeping-tax` |
| S42 | `compliance-calendar` |
| S43 | `social-media-content` |
| S44 | `local-seo-reviews` |
| S45 | `crm-loyalty-campaigns` |
| S46 | `pr-media-relations` |
| S47 | `events-popups` |
| S48 | `b2b-partnerships` |
| X01 | `expert-routing` |
| X02 | `consult` |
| X03 | `agent-authoring` |
| X04 | `skill-authoring` |
| X05 | `team-validation` |

Team skills added beyond the roster: X01 `expert-routing` (orchestrator's routing table), X02 `consult` (the `/consult` entry point, forks into `expert-orchestrator`), X03 `agent-authoring`, X04 `skill-authoring`, X05 `team-validation` (meta agent's toolkit, with `scripts/validate_team.py`).
