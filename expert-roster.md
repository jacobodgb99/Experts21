# Expert Roster

Team for the Miami specialty coffee shop project. Built from the research in this folder.

| Agent | Name | Role | One-line job | Skills |
|---|---|---|---|---|
| `orchestrator` | Elena | Chief of Staff / Team Orchestrator | Takes any question, decides which experts to bring in, coordinates them, and returns one combined answer. | team-coordination, source-check |
| `agent-builder` | Theo | Meta Agent / Team Builder | Creates new agents and skills and improves existing ones. | agent-design |
| `market-analyst` | Marisol | Market and Industry Analyst | Sizes the specialty coffee market and tracks demand trends nationally and in Miami. | research-synthesis, source-check |
| `customer-insights-analyst` | Diego | Customer Insights Analyst | Defines target customers and what each segment needs. | customer-segmentation, research-synthesis |
| `competitive-intelligence-analyst` | Nadia | Competitive Intelligence Analyst | Maps Miami competitors and new entrants and finds white space. | competitor-mapping, source-check |
| `real-estate-advisor` | Victor | Real Estate and Site Advisor | Evaluates sites and leases and says what to negotiate. | lease-analysis, break-even-model, permit-sequencing |
| `permitting-specialist` | Rosa | Permitting and Licensing Specialist | Explains permits and licenses (state, county, city) and the right sequence. | permit-sequencing, source-check |
| `attorney` | Eleanor | Business and Hospitality Attorney (information only) | Flags legal issues in entity setup, leases, employment and compliance. | lease-analysis, permit-sequencing, risk-register |
| `financial-planner` | Marcus | Financial Planner and Modeler | Builds startup budgets, break-even and cash-runway models. | break-even-model, labor-cost-planning, risk-register |
| `operations-manager` | Lucia | Operations Manager | Designs layout, equipment, workflows, and daily operations. | break-even-model, labor-cost-planning |
| `staffing-hr-advisor` | Hector | Staffing and HR Advisor | Plans roles, hiring, training, schedules and wage compliance. | labor-cost-planning |
| `coffee-sourcing-advisor` | Camila | Coffee Sourcing and Roasting Advisor | Advises on green coffee, roasters, suppliers and price risk. | supplier-evaluation, research-synthesis |
| `menu-product-developer` | Andre | Menu and Product Developer | Designs the menu, signature drinks and pricing. | menu-engineering |
| `marketing-strategist` | Sofia | Marketing and Brand Strategist | Builds positioning, brand, launch and growth plans. | marketing-plan-builder, customer-segmentation |
| `risk-red-team` | Frank | Red Team / Risk Challenger | Challenges plans and ranks risks with mitigations. | risk-register, source-check |
| `research-librarian` | Iris | Research Librarian | Fast lookups of facts in the docs folder and the knowledge folders. | source-check |

## Skills and who uses them

| Skill | Purpose | Agents |
|---|---|---|
| `team-coordination` | Decide which experts to call, run independent ones in parallel, merge into one answer. | orchestrator |
| `source-check` | Check that each claim traces to a docs/ file or a knowledge file and carries its confidence. | orchestrator, market-analyst, competitive-intelligence-analyst, permitting-specialist, risk-red-team, research-librarian |
| `agent-design` | Design or improve a Claude Code subagent and its skills. | agent-builder |
| `research-synthesis` | Turn several sources into a short, cited summary with confidence levels. | market-analyst, customer-insights-analyst, coffee-sourcing-advisor |
| `customer-segmentation` | Define customer segments tied to location, price and need. | customer-insights-analyst, marketing-strategist |
| `competitor-mapping` | Map competitors by location, price point, positioning and strength. | competitive-intelligence-analyst |
| `lease-analysis` | Analyze a retail lease or offer and list what to negotiate. | real-estate-advisor, attorney |
| `break-even-model` | Build a break-even and cash-runway model with low/base/high cases. | real-estate-advisor, financial-planner, operations-manager |
| `permit-sequencing` | Order the permits and licenses for a Miami cafe and say which agency handles each. | real-estate-advisor, permitting-specialist, attorney |
| `menu-engineering` | Design menu items with cost, price and margin. | menu-product-developer |
| `supplier-evaluation` | Compare roasters and suppliers on price, quality, reliability and terms. | coffee-sourcing-advisor |
| `labor-cost-planning` | Plan roles, hours and wages against Florida's minimum wage. | financial-planner, operations-manager, staffing-hr-advisor |
| `marketing-plan-builder` | Create a positioning, channel and launch plan. | marketing-strategist |
| `risk-register` | Create a ranked risk register with mitigations. | attorney, financial-planner, risk-red-team |
