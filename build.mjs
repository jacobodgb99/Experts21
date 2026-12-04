// Build step: reads agents, knowledge and docs from this repo and writes
//  - web/dist/agents.json            (public: name, role, model, voice for the sidebar)
//  - netlify/functions/team-data.json (private: full prompts + knowledge + docs, bundled into the function)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const exists = (p) => fs.existsSync(path.join(root, p));

function frontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const meta = {};
  if (m) for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return { meta, body: m ? m[2] : text };
}

const docs = {};
for (const f of fs.readdirSync(path.join(root, "docs")).filter((f) => f.endsWith(".md"))) docs[f] = read(`docs/${f}`);

const skillsText = {};
for (const d of fs.readdirSync(path.join(root, ".claude/skills"))) {
  const p = `.claude/skills/${d}/SKILL.md`;
  if (exists(p)) skillsText[d] = frontmatter(read(p)).body.trim();
}

const agents = [];
for (const f of fs.readdirSync(path.join(root, ".claude/agents")).filter((f) => f.endsWith(".md"))) {
  const { meta, body } = frontmatter(read(`.claude/agents/${f}`));
  const slug = meta.name || f.replace(/\.md$/, "");
  const nameMatch = body.match(/You are \*\*(.+?)\*\*, the (.+?) on the/);
  const voice = (body.match(/- Voice: (.+)\./) || [])[1] || "";
  const style = (body.match(/- Working style: (.+)/) || [])[1] || "";
  const docFiles = [...new Set([...body.matchAll(/docs\/([\w.-]+\.md)/g)].map((m) => m[1]))].filter((d) => docs[d]);
  let knowledge = "";
  const kdir = path.join(root, "knowledge", slug);
  if (fs.existsSync(kdir)) for (const k of fs.readdirSync(kdir)) {
    const kp = path.join(kdir, k);
    if (fs.statSync(kp).isFile() && /\.(md|txt|csv|json)$/i.test(k)) knowledge += `\n--- knowledge/${slug}/${k} ---\n${fs.readFileSync(kp, "utf8")}\n`;
  }
  agents.push({
    slug, name: nameMatch ? nameMatch[1] : slug, role: nameMatch ? nameMatch[2] : meta.description,
    model: meta.model || "sonnet", voice, style, description: meta.description || "",
    skills: (meta.skills || "").split(",").map((s) => s.trim()).filter(Boolean),
    docFiles, prompt: body.trim(), knowledge,
  });
}
agents.sort((a, b) => (a.slug === "orchestrator" ? -1 : b.slug === "orchestrator" ? 1 : a.name.localeCompare(b.name)));

fs.mkdirSync(path.join(root, "web/dist"), { recursive: true });
fs.copyFileSync(path.join(root, "web/index.html"), path.join(root, "web/dist/index.html"));
fs.writeFileSync(path.join(root, "web/dist/agents.json"), JSON.stringify(agents.map(({ slug, name, role, model, voice, style }) => ({ slug, name, role, model, voice, style }))));
fs.writeFileSync(path.join(root, "netlify/functions/team-data.json"), JSON.stringify({ agents, docs, skillsText, roster: docs["expert-roster.md"] || "" }));
console.log(`Built ${agents.length} agents, ${Object.keys(docs).length} docs.`);
