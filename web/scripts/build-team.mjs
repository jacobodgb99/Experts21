#!/usr/bin/env node
// Build-time generator: reads the expert team from this repository and writes
//   1. src/generated/team.json            -> public data for the browser (names, personas, models)
//   2. netlify/lib/generated/prompts.ts   -> server-only system prompts for the Netlify Functions
// Knowledge files, skills and research never reach the browser bundle: only the functions import (2).
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname, relative, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { parse as parseYaml } from "yaml";

const WEB = join(dirname(fileURLToPath(import.meta.url)), "..");
const REPO = join(WEB, "..");
const AGENTS_DIR = join(REPO, ".claude", "agents");
const SKILLS_DIR = join(REPO, ".claude", "skills");
const KNOWLEDGE_DIR = join(REPO, "knowledge");
const DOCS_DIR = join(REPO, "docs");

const MODEL_IDS = { opus: "claude-opus-5-5", sonnet: "claude-sonnet-5-5", haiku: "claude-haiku-5-5" };
// Research files every agent gets (the team's shared knowledge base). The roster, brains and
// how-to guides describe the team itself, so they are left out to keep prompts lean.
const RESEARCH_FILES = [
  "README.md",
  "01-market-overview.md",
  "02-target-customers.md",
  "03-competitors.md",
  "04-startup-costs.md",
  "05-operating-costs.md",
  "06-permits-and-licenses.md",
  "07-staffing.md",
  "08-marketing.md",
  "09-risks.md",
  "sources.md",
];
const COORDINATORS = new Set(["expert-orchestrator", "team-architect"]);
const MAX_KNOWLEDGE_FILE_BYTES = 200_000;

function fail(message) {
  console.error(`build-team: ${message}`);
  process.exit(1);
}

function splitFrontmatter(text, file) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) fail(`no frontmatter in ${file}`);
  return { meta: parseYaml(m[1]) ?? {}, body: m[2].trim() };
}

function listFiles(dir) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const entry of readdirSync(dir).sort()) {
    if (entry.startsWith(".")) continue;
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...listFiles(full));
    else out.push(full);
  }
  return out;
}

function readTextFile(file) {
  const buf = readFileSync(file);
  if (buf.length > MAX_KNOWLEDGE_FILE_BYTES) return { skipped: `larger than ${MAX_KNOWLEDGE_FILE_BYTES} bytes` };
  if (buf.includes(0)) return { skipped: "binary file (convert it to text or markdown to include it)" };
  return { text: buf.toString("utf8").trim() };
}

function persona(body, file) {
  const pick = (label) => {
    const m = body.match(new RegExp(`^- \\*\\*${label}:\\*\\* (.+)$`, "m"));
    if (!m) fail(`missing "${label}" in ${file}`);
    return m[1].trim();
  };
  return {
    firstName: pick("Name").split(".")[0].trim(),
    voice: pick("Voice"),
    style: pick("Working style"),
  };
}

// Group and short role from the team table in CLAUDE.md.
function teamTable() {
  const rows = {};
  const claudeMd = readFileSync(join(REPO, "CLAUDE.md"), "utf8");
  for (const line of claudeMd.split("\n")) {
    const m = line.match(/^\|\s*([^|]+?)\s*\|\s*`([a-z0-9-]+)`\s*\|\s*[^|]+\|\s*[^|]+\|\s*([^|]+?)\s*\|$/);
    if (m) rows[m[2]] = { group: m[1], role: m[3] };
  }
  return rows;
}

const WEB_PREAMBLE = (firstName, name) => `# Web app context (read first)

You are answering inside the Experts21 web app, not inside Claude Code. That changes a few things in the instructions below:

- **You have no tools.** You cannot read, search or write files, browse the web or call other agents. Everything you would normally read is already included in this prompt: the research brief (\`docs/\`) above, and below your instructions, your preloaded skills and your knowledge folders (\`knowledge/shared/\` and \`knowledge/${name}/\`). Wherever the instructions say "read", "Glob" or "use the X skill", use the included copy.
- **Cite files by their repository path** (e.g. \`docs/05-operating-costs.md\`, \`knowledge/${name}/<file>\`), exactly as you would in Claude Code. At the end, list the documents you relied on.
- **You cannot save files.** Do not write to \`deliverables/\` or the assumption log; put your assumptions in your answer instead.
- **You cannot verify on the web.** When a fact is likely stale or needs a live check, say what to check and where.
- **You cannot call other experts.** Put questions for them under **Handoffs**; the user or the orchestrator will route them.
- Keep your persona (${firstName}) and the team's standard response format. Answer in the user's language.
`;

function main() {
  const table = teamTable();

  // Research block shared by every agent (identical text, so the prompt cache can be shared).
  let research = "# Research brief: the docs/ folder (December 2026)\n\nThese are the full contents of the project's research files.\n";
  for (const f of RESEARCH_FILES) {
    const path = join(DOCS_DIR, f);
    if (!existsSync(path)) fail(`missing research file docs/${f}`);
    research += `\n\n<file path="docs/${f}">\n${readFileSync(path, "utf8").trim()}\n</file>`;
  }

  // Shared knowledge folder.
  const knowledgeBlock = (folder) => {
    const files = listFiles(join(KNOWLEDGE_DIR, folder));
    const parts = [];
    const names = [];
    for (const file of files) {
      const rel = relative(REPO, file).split("\\").join("/");
      const res = readTextFile(file);
      if (res.skipped) {
        parts.push(`<file path="${rel}" included="false">Not included: ${res.skipped}.</file>`);
      } else {
        parts.push(`<file path="${rel}">\n${res.text}\n</file>`);
      }
      if (basename(file) !== "README.md") names.push(rel);
    }
    return { text: parts.join("\n\n"), clientFiles: names };
  };
  const shared = knowledgeBlock("shared");

  const agentFiles = readdirSync(AGENTS_DIR).filter((f) => f.endsWith(".md")).sort();
  if (agentFiles.length === 0) fail("no agents found in .claude/agents/");

  const publicTeam = [];
  const serverAgents = {};
  for (const f of agentFiles) {
    const file = join(AGENTS_DIR, f);
    const { meta, body } = splitFrontmatter(readFileSync(file, "utf8"), file);
    const name = meta.name;
    if (!name) fail(`no name in ${f}`);
    const modelAlias = meta.model;
    if (!MODEL_IDS[modelAlias]) fail(`unknown model "${modelAlias}" in ${f}`);
    const p = persona(body, f);

    const skillParts = [];
    for (const skill of meta.skills ?? []) {
      const skillFile = join(SKILLS_DIR, skill, "SKILL.md");
      if (!existsSync(skillFile)) fail(`agent ${name} references missing skill ${skill}`);
      const s = splitFrontmatter(readFileSync(skillFile, "utf8"), skillFile);
      skillParts.push(`<skill name="${skill}" path=".claude/skills/${skill}/SKILL.md">\n${s.body}\n</skill>`);
    }
    const own = knowledgeBlock(name);

    const prompt = [
      WEB_PREAMBLE(p.firstName, name),
      `# Your agent definition (.claude/agents/${f})\n\n${body}`,
      `# Your preloaded skills\n\n${skillParts.join("\n\n") || "(none)"}`,
      `# Your knowledge folders (the client's own documents; newer than docs/ when they conflict)\n\n${shared.text}\n\n${own.text || `(knowledge/${name}/ is empty)`}`,
    ].join("\n\n---\n\n");

    const row = table[name] ?? { group: COORDINATORS.has(name) ? "Coordination" : "Other", role: meta.description };
    publicTeam.push({
      id: name,
      firstName: p.firstName,
      voice: p.voice,
      style: p.style,
      model: modelAlias,
      modelId: MODEL_IDS[modelAlias],
      group: row.group,
      role: row.role,
      description: meta.description,
      isCoordinator: COORDINATORS.has(name),
      knowledgeFileCount: own.clientFiles.length + shared.clientFiles.length,
    });
    serverAgents[name] = {
      firstName: p.firstName,
      model: modelAlias,
      modelId: MODEL_IDS[modelAlias],
      role: row.role,
      description: meta.description,
      isCoordinator: COORDINATORS.has(name),
      prompt,
    };
  }

  if (!serverAgents["expert-orchestrator"]) fail("expert-orchestrator agent is missing");

  // Order the sidebar like the team table in CLAUDE.md.
  const order = Object.keys(table);
  publicTeam.sort((a, b) => (order.indexOf(a.id) + 1 || 999) - (order.indexOf(b.id) + 1 || 999));

  const genPublic = join(WEB, "src", "generated");
  const genServer = join(WEB, "netlify", "lib", "generated");
  mkdirSync(genPublic, { recursive: true });
  mkdirSync(genServer, { recursive: true });
  writeFileSync(join(genPublic, "team.json"), JSON.stringify({ generatedAt: new Date().toISOString(), agents: publicTeam }, null, 2));
  writeFileSync(
    join(genServer, "prompts.ts"),
    `// GENERATED by scripts/build-team.mjs from .claude/agents, .claude/skills, knowledge/ and docs/.\n` +
      `// Do not edit; do not import from browser code (it holds client documents).\n` +
      `export interface ServerAgent { firstName: string; model: "opus" | "sonnet" | "haiku"; modelId: string; role: string; description: string; isCoordinator: boolean; prompt: string }\n` +
      `export const RESEARCH: string = ${JSON.stringify(research)};\n` +
      `export const AGENTS: Record<string, ServerAgent> = ${JSON.stringify(serverAgents, null, 2)};\n`,
  );

  const chars = Object.values(serverAgents).map((a) => a.prompt.length + research.length);
  console.log(
    `build-team: ${publicTeam.length} agents, research ${research.length.toLocaleString()} chars, ` +
      `prompt sizes ${Math.min(...chars).toLocaleString()}–${Math.max(...chars).toLocaleString()} chars`,
  );
}

main();
