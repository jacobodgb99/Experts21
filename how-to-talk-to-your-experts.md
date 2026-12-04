# How to Talk to Your Experts

## Ask one expert
Type `@` and pick the agent, then your question:

```
@agent-permitting-specialist What permits does a 20-seat cafe need, and in what order?
@agent-real-estate-advisor Using the document in my knowledge folder, should we sign this lease as written? Top three things to negotiate?
```

## Ask the whole team
Start with the orchestrator:

```
@agent-orchestrator Should we sign this lease? Bring in the experts and tell me what to negotiate.
```

## Four team prompts
1. `@agent-orchestrator Build a 12-month launch plan and budget for a 1,200 sq ft cafe in Coral Gables.`
2. `@agent-orchestrator Compare Wynwood vs Coral Gables vs Brickell for our first location. Include rent, customers, competition, risks.`
3. `@agent-orchestrator Draft the opening checklist from permits to hiring to menu, with owners and deadlines.`
4. `@agent-orchestrator Red-team our plan: what is the weakest assumption and how do we protect against it?`

## Add knowledge
Put documents in `knowledge/<agent-name>/` and commit to main. Agents read their folder before answering.
