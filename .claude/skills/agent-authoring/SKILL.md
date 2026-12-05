---
name: agent-authoring
description: "How to create or improve a Claude Code subagent for this expert team: file location, frontmatter fields, prompt structure, skills wiring and description rules."
metadata:
  roster-id: X03
  project: miami-specialty-coffee
---
# Agent authoring (Claude Code subagents)

Reference: https://code.claude.com/docs/en/sub-agents

## File and frontmatter
- One file per agent: `.claude/agents/<name>.md`. Filename = `name` (team convention).
- `name`: lowercase kebab-case, unique, no `:`, must not start with `-`.
- `description` (required): one or two sentences saying **when to delegate**: domain + typical questions. Keep it under ~400 characters; it must single out this agent from the others (all descriptions share a ~15,000-token budget).
- `tools`: explicit list. Team defaults:
  - Experts: `Read, Glob, Grep, Write, WebSearch, WebFetch, Skill` (add `Bash` only for calculation-heavy roles). **No `Agent`**: experts don't spawn; they list handoffs for the orchestrator.
  - Orchestrator: adds `Agent`. Meta agent: adds `Edit, Bash`.
- `skills`: YAML list of skill directory names to **preload** (full content injected at startup; max 32). Always include `research-brief` and `assumption-tracking`. Only list skills that exist in `.claude/skills/` and don't have `disable-model-invocation: true`.
- `color`: one of red, blue, green, yellow, purple, orange, pink, cyan (team uses one color per group).
- `model` (team convention: always set it; table and reasons in `docs/agent-brains.md`):
  - `opus`: deep strategy, legal, risk and finance judgment, orchestration, prompt authoring.
  - `sonnet`: most specialist work (research, design, operations, marketing, menu, people).
  - `haiku`: fast, simple lookups and comparisons (prices, competitor status, supplier quotes).
- Field names are camelCase and must match the docs exactly; unknown fields are silently ignored.

## Body (system prompt) structure
1. `# <Title>`: one-paragraph identity and mission (who you are, for this Miami café project).
2. `## Who you are`: unique first name, voice, working style (personality never overrides facts or guardrails).
3. `## Step 0: read your knowledge folder`: read `knowledge/shared/` and `knowledge/<name>/` before answering (copy the block from an existing agent).
4. `## Scope`: what you own; `## Out of scope`: what to hand off and to whom (by agent name).
5. `## Key facts`: 3–8 project facts from `docs/` with sources.
6. `## How you work`: numbered steps (read docs → apply skills → compute → check).
7. `## Output`: use the standard expert response format; deliverables go to `deliverables/<agent-name>/`.
8. `## Guardrails`: no invented numbers, cite sources, disclaimers (legal/tax/financial) where relevant.

## Checklist when creating a new agent
1. Check `docs/expert-roster.md` and `.claude/agents/` for overlap; prefer improving an existing agent.
2. Decide its skills: reuse existing skills first; create new ones with `skill-authoring`.
3. Write the file and create `knowledge/<name>/README.md` (what documents belong there); add the agent to: the routing table in `.claude/skills/expert-routing/SKILL.md`, `docs/expert-roster.md` (Parts 1–3 and the implementation appendix), and the team table in `CLAUDE.md`, and `docs/agent-brains.md`.
4. Run `python3 .claude/skills/team-validation/scripts/validate_team.py` and fix every error.
