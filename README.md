# Experts21

A team of AI expert agents (Claude Code subagents and skills) that advises a consultant on opening a specialty coffee shop in Miami, Florida.

- [CLAUDE.md](CLAUDE.md): the team and how to use it (start with `/consult <question>`).
- [docs/how-to-talk-to-your-experts.md](docs/how-to-talk-to-your-experts.md): example prompts for one expert or the whole team.
- [docs/](docs/README.md): research brief on market, customers, competitors, costs, permits, staffing, marketing and risks.
- [docs/expert-roster.md](docs/expert-roster.md): roles, skills and how they are wired.
- [docs/agent-brains.md](docs/agent-brains.md): each agent's model, name and personality.
- `knowledge/`: per-agent folders for your documents; agents read them before answering.
- `.claude/agents/` and `.claude/skills/`: the agents and skills themselves.
- [web/](web/README.md): a React web app for chatting with any expert or the whole team, deployed on Netlify (the API key stays in a Netlify Function). Deploy steps are in `web/README.md`; `netlify.toml` at the root configures the build.
