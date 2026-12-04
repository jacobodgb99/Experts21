// Netlify Function: the Anthropic API key lives only here (env var ANTHROPIC_API_KEY).
const data = require("./team-data.json");

const MODELS = { opus: "claude-opus-5-5", sonnet: "claude-sonnet-5-5", haiku: "claude-haiku-5-5" };
const json = (status, obj) => ({ statusCode: status, headers: { "content-type": "application/json" }, body: JSON.stringify(obj) });

async function callClaude({ model, system, messages, max_tokens = 900 }) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: MODELS[model] || MODELS.sonnet, max_tokens, system, messages }),
  });
  const out = await res.json();
  if (!res.ok) throw new Error(out?.error?.message || `Anthropic API error ${res.status}`);
  return out.content.filter((b) => b.type === "text").map((b) => b.text).join("\n");
}

function systemFor(agent) {
  const docs = agent.docFiles.map((d) => `--- docs/${d} ---\n${data.docs[d]}`).join("\n\n");
  const skills = agent.skills.map((s) => `### Skill: ${s}\n${data.skillsText[s] || ""}`).join("\n\n");
  return `${agent.prompt}\n\n(You are answering inside a web chat. You cannot read files; everything you need is below. Cite the file paths you use. Keep answers under about 350 words.)\n\n# YOUR SKILLS\n${skills}\n\n# YOUR KNOWLEDGE FOLDER\n${agent.knowledge || "(empty)"}\n\n# RESEARCH DOCS\n${docs}`;
}

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return json(405, { error: "POST only" });
  if (!process.env.ANTHROPIC_API_KEY) return json(500, { error: "ANTHROPIC_API_KEY is not set in Netlify." });
  if (process.env.APP_PASSWORD && event.headers["x-app-password"] !== process.env.APP_PASSWORD) return json(401, { error: "Wrong or missing password." });
  let body;
  try { body = JSON.parse(event.body || "{}"); } catch { return json(400, { error: "Bad JSON" }); }
  const clip = (s) => String(s || "").slice(0, 2000);
  try {
    if (body.mode === "route") {            // Elena picks the experts
      const roster = data.agents.filter((a) => a.slug !== "orchestrator").map((a) => `${a.slug}: ${a.name}, ${a.role}`).join("\n");
      const text = await callClaude({ model: "haiku", max_tokens: 200,
        system: `You are Elena, the orchestrator. Choose 2 to 4 experts to answer the question. Always include risk-red-team for decisions. Reply with ONLY a JSON array of slugs.\n${roster}`,
        messages: [{ role: "user", content: clip(body.question) }] });
      const valid = new Set(data.agents.map((a) => a.slug));
      let picks = []; try { picks = JSON.parse(text.match(/\[[\s\S]*\]/)[0]); } catch {}
      picks = picks.filter((s) => valid.has(s) && s !== "orchestrator").slice(0, 4);
      if (!picks.length) picks = ["market-analyst", "financial-planner", "risk-red-team"];
      return json(200, { experts: picks });
    }
    if (body.mode === "synthesize") {       // Elena combines expert answers
      const elena = data.agents.find((a) => a.slug === "orchestrator");
      const parts = (body.answers || []).slice(0, 4).map((a) => `## ${clip(a.name)}\n${String(a.text || "").slice(0, 3000)}`).join("\n\n");
      const text = await callClaude({ model: "opus", max_tokens: 1100,
        system: `${elena.prompt}\n\nMerge the expert answers below into ONE answer for the user: recommendation, key risks, next steps with owners, open questions, and who contributed. Keep it under 450 words. Do not invent facts beyond the experts' answers.`,
        messages: [{ role: "user", content: `Question: ${clip(body.question)}\n\nExpert answers:\n${parts}` }] });
      return json(200, { text });
    }
    const agent = data.agents.find((a) => a.slug === body.agent);  // single expert chat
    if (!agent) return json(400, { error: "Unknown agent" });
    const messages = (body.messages || []).slice(-8).map((m) => ({ role: m.role === "assistant" ? "assistant" : "user", content: clip(m.content) }));
    if (!messages.length || messages[0].role !== "user") return json(400, { error: "Send at least one user message." });
    const text = await callClaude({ model: agent.model, system: systemFor(agent), messages });
    return json(200, { text, agent: agent.name });
  } catch (e) { return json(500, { error: e.message }); }
};
