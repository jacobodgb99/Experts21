# Web app (deploy on Netlify)

Vanilla JS front end + one Netlify Function. No npm install needed.

- `build.mjs` reads `.claude/agents`, `.claude/skills`, `knowledge/` and `docs/` at build time.
- `netlify/functions/chat.js` calls the Anthropic API; the key never reaches the browser.

## Deploy
1. Push this repo to GitHub (main).
2. app.netlify.com → Add new project → Import an existing project → GitHub → pick the repo.
3. Leave build settings as they are (netlify.toml sets them).
4. Environment variables: `ANTHROPIC_API_KEY` (mark secret). Optional: `APP_PASSWORD`.
5. Deploy, open the site, ask Victor and the whole team a question.

## Local check (no API call)
`node web/build.mjs` should print "Built 16 agents, ...".
