---
name: team-validation
description: "Validate the expert team configuration: agent and skill frontmatter, skill references, name uniqueness, size limits. Run after any change to agents or skills."
metadata:
  roster-id: X05
  project: miami-specialty-coffee
---
# Team validation

Run from the project root:

```bash
python3 .claude/skills/team-validation/scripts/validate_team.py
```

It checks:
- Every agent file in `.claude/agents/` parses, has `name` and `description`, a filename that matches `name`, a valid name, and a unique name.
- Every skill listed in an agent's `skills:` exists in `.claude/skills/<name>/SKILL.md`, is not `disable-model-invocation: true`, and each agent has ≤ 32 skills.
- Every `SKILL.md` parses, its `name` matches its directory, it has a description ≤ 1,536 characters (with `when_to_use`), and it is under 500 lines.
- `context: fork` skills point to an agent that exists.
- Every agent sets a valid `model`, has `knowledge/<name>/README.md`, tells itself to read that folder, and has a first name unique across the team.
- Warnings: skills used by no agent; agent descriptions over 600 characters; total description size near the 15,000-token budget; agents missing from the `expert-routing` table.

Exit code 0 = no errors. Fix every **ERROR** before committing; review **WARN** lines.
