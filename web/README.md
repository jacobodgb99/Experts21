# Experts21 web app

A small React app for talking to the Miami coffee shop expert team in a browser:

- **Sidebar:** every agent in `.claude/agents/` with its first name, role, personality (voice and working style) and model (Opus, Sonnet or Haiku).
- **Chat window:** a multi-turn chat with any one expert.
- **Ask the whole team:** your question goes to Marisol (`expert-orchestrator`). She picks up to 5 experts and writes each a brief. The experts answer in parallel, and she merges their work into one combined answer.

The agents, their skills, their knowledge folders and the `docs/` research are read from this repository **at build time**. Change an agent, or drop a file into `knowledge/<agent-name>/`, then push to `main`: Netlify rebuilds and the app picks up the change.

## How it keeps your API key safe

```
Browser (React)  ──POST /api/expert, /api/plan, /api/synthesize──▶  Netlify Functions  ──▶  Claude API
   no key here                                                     reads ANTHROPIC_API_KEY
```

- The browser only calls this site's own `/api/*` endpoints. The **Claude API call runs in a Netlify Function**, which reads the key from the `ANTHROPIC_API_KEY` environment variable on Netlify. The key never appears in the browser or in the built files.
- The agents' full prompts, including the client documents in `knowledge/`, are compiled into the functions only (`netlify/lib/generated/`). The browser bundle gets just names, roles, personalities and models (`src/generated/team.json`).
- **Optional passcode:** set `APP_PASSCODE` and the functions refuse any request without it. Anyone who finds your URL could otherwise spend your API credits, so this is recommended. The app asks for the passcode once and remembers it in that browser.

## Deploy to Netlify (step by step)

You need a GitHub account with this repository, a [Netlify](https://app.netlify.com) account (the free tier works) and an Anthropic API key from the [Claude Console](https://platform.claude.com/) (**API keys** page).

1. **Create the site.** Sign in to Netlify and click **Add new project** (called **Add new site** in some accounts), then **Import an existing project**.
2. **Connect GitHub.** Pick **GitHub**, authorize Netlify, and choose this repository (`Experts21`).
3. **Leave the build settings as they are.** Netlify reads `netlify.toml` at the repository root, which already sets:
   - base directory `web`
   - build command `npm run build`
   - publish directory `dist`
   - functions directory `netlify/functions`
   - Node 22

   Branch to deploy: `main`.
4. **Add your API key.** Before the first deploy (or right after it), go to **Project configuration → Environment variables → Add a variable** (**Site configuration** in some accounts).
   - Key: `ANTHROPIC_API_KEY`
   - Value: your key (starts with `sk-ant-`)
   - Scopes: at least **Functions**
   - Mark it as a secret if offered.
5. **Recommended: add a passcode.** Add a second variable with key `APP_PASSCODE` and any phrase you will share with the people allowed to use the app.
6. **Deploy.** Click **Deploy**. If the site was already deployed before you added the variables, go to **Deploys → Trigger deploy → Deploy site**, because environment variables take effect on the next deploy.
7. **Try it.** Open the site URL Netlify gives you (e.g. `https://<name>.netlify.app`) and do two checks:
   - Click **Frank** and ask: *"Using my knowledge folder, should we sign the Brickell lease as written?"*
   - Click **Ask the whole team** and try one of the example questions.
8. **Updates.** Every push to `main` redeploys automatically. This includes new files in `knowledge/`, edited agents and edited skills.

### If something goes wrong

| What you see | Fix |
|---|---|
| "ANTHROPIC_API_KEY is not set" | Add the variable (step 4) and redeploy (step 6). |
| "The Anthropic API rejected the API key" | The key is wrong or revoked. Create a new one in the Claude Console, update the variable and redeploy. |
| The app asks for a passcode | `APP_PASSCODE` is set. Enter the same value. |
| "The answer was cut off…" | Netlify stops a function after a time limit. Ask a narrower question, or type "continue". In team mode each expert and the final merge run as separate calls to stay under the limit. |
| "Rate limited" | Too many requests at once for your API tier. Wait a minute and try again. |
| "API not found" while running locally | Use `netlify dev` (below), not `npm run dev`: plain Vite does not run the functions. |

## Run it locally

```bash
cd web
npm install
```

Then, from the **repository root** (so the Netlify CLI finds `netlify.toml`):

```bash
ANTHROPIC_API_KEY=sk-ant-... npx netlify-cli dev
```

Open the URL it prints (usually http://localhost:8888). `npm run build` builds the site into `web/dist`. `npm run typecheck` type-checks both the app and the functions.

## How it works

| Piece | File |
|---|---|
| Build step: reads `.claude/agents`, the skills each agent preloads, `knowledge/shared` and `knowledge/<agent>`, and the `docs/` research | `scripts/build-team.mjs` |
| One expert, multi-turn chat (also used for each expert in team mode) | `netlify/functions/expert.mts` → `/api/expert` |
| Team step 1: Marisol picks experts and writes briefs (structured output) | `netlify/functions/plan.mts` → `/api/plan` |
| Team step 3: Marisol merges the answers into one | `netlify/functions/synthesize.mts` → `/api/synthesize` |
| Shared server code (API key, passcode, streaming, errors) | `netlify/lib/claude.ts`, `netlify/lib/team.ts` |
| The React app | `src/App.tsx`, `src/api.ts`, `src/styles.css` |

- **The same prompts as in Claude Code.** Each agent's system prompt contains the following, in order:
  1. the research brief (`docs/`);
  2. a short "web app" note: no tools, everything is included below, and other experts are reached through handoffs;
  3. the agent file;
  4. its preloaded skills;
  5. its knowledge folders.

  Text files in `knowledge/` are included, up to 200 KB each. Binary files (PDF, images, Word) are listed but not included, so save documents as `.md` or `.txt` for the web app.
- **Models.** Each agent runs on the model in its agent file: `opus` → `claude-opus-5-5`, `sonnet` → `claude-sonnet-5-5`, `haiku` → `claude-haiku-5-5`.
  - **Effort:** single-expert chats run at effort `medium` (Haiku: `low`). Team-mode experts and the planning step run at `low` to stay fast. The final merge runs at `medium`.
- **Refusal fallbacks.** Opus and Sonnet requests opt in to server-side refusal fallbacks (`fallbacks: "default"`). If a model's safety check declines a request, the API retries it on Anthropic's recommended fallback model. When that happens, the app shows a note saying which model answered. Haiku 5.5 has no server-side fallback, so its requests don't use one.
- **Prompt caching.** The research block comes first and is identical for every agent, so it is cached and shared across agents on the same model. The agent's own block is cached too, which keeps follow-up questions cheaper.
- **Chats are stored in your browser** (localStorage), not on a server. **New chat** clears the current one.

## Differences from the Claude Code team

- **No tools.** The agents can't browse the web or save files to `deliverables/`, so they say what to verify and where.
- **One round in team mode.** The experts' handoffs are listed in the combined answer instead of getting a second round.

For deep work, use Claude Code in this repository (`/consult …`).

## Cost

Every message sends the agent's full prompt: about 15–20K tokens of research, skills and knowledge, most of it cached after the first call. A team question makes 2–7 model calls (plan, up to 5 experts, merge), mostly on Opus. Check usage in the Claude Console and set a monthly spend limit there.
