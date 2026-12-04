# Miami Specialty Coffee Shop Expert Team

This repo holds research (`docs/`), a team of 16 expert subagents (`.claude/agents/`), shared skills (`.claude/skills/`) and a knowledge folder per agent (`knowledge/<agent>/`).

## Use
- Ask the team: `@agent-orchestrator <question>`; it picks experts, runs independent ones in parallel and returns one answer.
- Ask one expert: `@agent-<name> <question>` (see `docs/how-to-talk-to-your-experts.md`).
- Roster: `docs/expert-roster.md`. Brains and personalities: `docs/agent-brains.md`.

## Rules for every agent
- Read your `knowledge/<agent>/` folder and the relevant `docs/` files first.
- Cite file paths; keep "sourced" vs "Analysis" labels; flag low-confidence data.
- Do not invent fees, rents or statistics. Verify with agencies. Attorney and financial agents give information, not licensed advice.
- Add or change agents via `agent-builder`; then update the roster and brains docs.

## Known gaps
See `docs/09-open-questions.md`.
