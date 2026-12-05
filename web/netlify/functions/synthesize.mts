// POST /api/synthesize: the orchestrator (Marisol) merges the experts' answers into one combined answer.
import type { Config } from "@netlify/functions";
import { AGENTS, HttpError, asText, getAgent, handle, readJson, streamAnswer, systemFor } from "../lib/claude";
import { SYNTHESIS_INSTRUCTIONS, historyText, readHistory } from "../lib/team";

export default handle(async (req) => {
  const body = await readJson(req);
  const question = asText(body.question, "question", 20_000);
  const history = readHistory(body.history);
  const restatement = typeof body.restatement === "string" ? body.restatement.slice(0, 4_000) : "";
  const assumptions = Array.isArray(body.assumptions)
    ? body.assumptions.filter((a): a is string => typeof a === "string").slice(0, 20).map((a) => a.slice(0, 1_000))
    : [];
  if (!Array.isArray(body.answers) || body.answers.length === 0) throw new HttpError(400, "answers must be a non-empty array.");

  const answers = body.answers.slice(0, 6).map((a, i) => {
    const rec = (a ?? {}) as Record<string, unknown>;
    const agent = getAgent(rec.agent);
    const text = typeof rec.text === "string" && rec.text.trim() ? rec.text.slice(0, 40_000) : "(no answer: this expert's call failed or was cut off)";
    return `<expert_answer n="${i + 1}" agent="${agent.id}" name="${AGENTS[agent.id].firstName}">\n${text}\n</expert_answer>`;
  });

  const orchestrator = getAgent("expert-orchestrator");
  const content =
    historyText(history) +
    `<client_question>\n${question}\n</client_question>\n\n` +
    (restatement ? `<your_plan>\nRestatement: ${restatement}\nAssumptions:\n${assumptions.map((a) => `- ${a}`).join("\n")}\n</your_plan>\n\n` : "") +
    `${answers.join("\n\n")}\n\nWrite the combined answer now.`;

  return streamAnswer(orchestrator, {
    system: systemFor(orchestrator, SYNTHESIS_INSTRUCTIONS),
    messages: [{ role: "user", content }],
    maxTokens: 12000,
    effort: "medium",
  });
});

export const config: Config = { path: "/api/synthesize" };
