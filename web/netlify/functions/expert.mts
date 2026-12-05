// POST /api/expert: chat with one expert (multi-turn), or answer one brief in team mode.
import type { Config } from "@netlify/functions";
import type Anthropic from "@anthropic-ai/sdk";
import { HttpError, asText, getAgent, handle, readJson, streamAnswer, systemFor } from "../lib/claude";
import { historyText, readHistory } from "../lib/team";

const MAX_MESSAGES = 40;
const MAX_TOTAL_CHARS = 300_000;

function readMessages(value: unknown): Anthropic.Beta.BetaMessageParam[] {
  if (!Array.isArray(value) || value.length === 0) throw new HttpError(400, "messages must be a non-empty array.");
  const recent = value.slice(-MAX_MESSAGES);
  // The conversation sent to Claude must start with a user turn.
  while (recent.length && (recent[0] as { role?: unknown })?.role !== "user") recent.shift();
  let total = 0;
  const messages = recent.map((m, i) => {
    const rec = (m ?? {}) as Record<string, unknown>;
    if (rec.role !== "user" && rec.role !== "assistant") throw new HttpError(400, `messages[${i}].role must be user or assistant.`);
    const content = asText(rec.content, `messages[${i}].content`, 100_000);
    total += content.length;
    return { role: rec.role, content } as Anthropic.Beta.BetaMessageParam;
  });
  if (total > MAX_TOTAL_CHARS) throw new HttpError(413, "Conversation is too long. Start a new chat.");
  if (messages.length === 0 || messages[messages.length - 1].role !== "user")
    throw new HttpError(400, "The last message must be from the user.");
  return messages;
}

export default handle(async (req) => {
  const body = await readJson(req);
  const agent = getAgent(body.agent);

  if (body.mode === "team") {
    const question = asText(body.question, "question", 20_000);
    const brief = asText(body.brief, "brief", 8_000);
    const history = readHistory(body.history);
    const content =
      historyText(history) +
      `Marisol (expert-orchestrator) is coordinating the team on the client's question and has briefed you.\n\n` +
      `<brief>\n${brief}\n</brief>\n\n<client_question>\n${question}\n</client_question>\n\n` +
      `Answer in your standard expert response format, focused on your lane, in at most about 400 words. ` +
      `Other experts are answering their parts in parallel; list anything outside your lane under Handoffs.`;
    return streamAnswer(agent, {
      system: systemFor(agent),
      messages: [{ role: "user", content }],
      maxTokens: 6000,
      effort: "low",
    });
  }

  return streamAnswer(agent, {
    system: systemFor(agent),
    messages: readMessages(body.messages),
    maxTokens: 12000,
    effort: agent.model === "haiku" ? "low" : "medium",
  });
});

export const config: Config = { path: "/api/expert" };
