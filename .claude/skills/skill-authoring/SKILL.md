---
name: skill-authoring
description: "How to create or improve a Claude Code skill for this expert team: SKILL.md location, frontmatter, concise body, supporting files, and wiring it to agents."
metadata:
  roster-id: X04
  project: miami-specialty-coffee
---
# Skill authoring (Claude Code skills)

Reference: https://code.claude.com/docs/en/skills

## File and frontmatter
- `.claude/skills/<skill-name>/SKILL.md`; the directory name is the skill name (lowercase kebab-case). Set `name:` to the same value.
- `description`: what it does and when to use it; key use case first. `description` + `when_to_use` are capped at 1,536 characters (team target: under 250).
- Team conventions:
  - **Knowledge skills** that experts preload: `user-invocable: false` (keeps the `/` menu clean; Claude and agents can still use them). Never set `disable-model-invocation: true` on them, or they can't be preloaded.
  - **Entry-point skills** the user runs (like `consult`): user-invocable; may use `context: fork` + `agent: <agent-name>` + `argument-hint`, and `$ARGUMENTS` in the body.
  - Use `metadata: {roster-id: Sxx}` to link the skill to `docs/expert-roster.md`.
- Optional fields: `allowed-tools`, `model`, `effort`, `paths`, `arguments`. Field names must match the docs exactly; unknown fields are silently ignored.

## Body
- Keep it **short and actionable** (target 30–80 lines; hard limit 500). Preloaded skills cost tokens in every agent that lists them.
- Structure: title → project facts with sources (from `docs/`) → method/checklist → output format → rules/pitfalls.
- Put long reference material in supporting files in the same folder and link them (`[reference.md](reference.md)`); scripts go in `scripts/`.
- Write instructions, not essays. Cite `docs/` files for numbers; mark estimates.

## Wiring
1. Add the skill to the `skills:` list of every agent that needs it (max 32 per agent).
2. Update `docs/expert-roster.md` (Part 2 table, Part 3 table, implementation appendix).
3. Run `python3 .claude/skills/team-validation/scripts/validate_team.py`.
