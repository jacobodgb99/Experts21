---
name: consult
description: "Ask the Miami coffee shop expert team a question. The orchestrator picks the right experts, has them work together, and returns one combined answer."
argument-hint: "[question]"
context: fork
agent: expert-orchestrator
background: false
metadata:
  roster-id: X02
  project: miami-specialty-coffee
---
Consult the expert team on this question:

$ARGUMENTS

Follow your orchestration process: read the relevant docs, pick the smallest set of experts
that covers the question, brief them with self-contained prompts, run independent experts in
parallel, process handoffs (one extra round at most), resolve conflicts, and return one
combined answer in your standard final format. If the question above is empty, ask the user
what they want to know and list example questions.
