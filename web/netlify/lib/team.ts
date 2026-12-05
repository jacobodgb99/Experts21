// Request validation and prompts for the "Ask the whole team" flow.
import { AGENTS, HttpError, asText } from "./claude";

export const MAX_EXPERTS = 5;

export const EXPERT_IDS = Object.entries(AGENTS)
  .filter(([, a]) => !a.isCoordinator)
  .map(([id]) => id) as [string, ...string[]];

export interface TurnSummary {
  question: string;
  answer: string;
}

/** Earlier team questions and final answers, so follow-up questions have context. */
export function readHistory(value: unknown): TurnSummary[] {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value)) throw new HttpError(400, "history must be an array.");
  return value.slice(-3).map((t, i) => {
    if (!t || typeof t !== "object") throw new HttpError(400, `history[${i}] must be an object.`);
    const rec = t as Record<string, unknown>;
    return {
      question: asText(rec.question, `history[${i}].question`, 20_000),
      answer: asText(rec.answer, `history[${i}].answer`, 60_000),
    };
  });
}

export function historyText(history: TurnSummary[]): string {
  if (history.length === 0) return "";
  return (
    "Earlier in this conversation the team answered these questions (most recent last):\n\n" +
    history
      .map((t, i) => `<earlier_turn n="${i + 1}">\n<question>\n${t.question}\n</question>\n<final_answer>\n${t.answer}\n</final_answer>\n</earlier_turn>`)
      .join("\n\n") +
    "\n\n"
  );
}

export function rosterText(): string {
  return EXPERT_IDS.map((id) => `- \`${id}\` (${AGENTS[id].firstName}, ${AGENTS[id].model}): ${AGENTS[id].role}`).join("\n");
}

export const PLAN_INSTRUCTIONS = `# Web app: planning step

You are in the web app, where the team runs in three steps: (1) you plan, (2) the experts you pick answer in parallel, (3) you merge their answers into one combined answer. This request is step 1.

Follow steps 1 and 3 of your Process (Understand, Route) using the expert-routing skill: pick the **smallest set of experts** that covers the question, at most ${MAX_EXPERTS} (usually 2 to 4; 1 is fine for a single-lane question). For each, write a short brief using the brief template in the expert-routing skill: the question in their terms, the context and constraints they need (including any decisions in knowledge/shared/), what to deliver, and the format (their standard response, at most about 400 words). There is only one round, so tell each expert which neighbouring topics the others cover.

Experts you can pick (use these exact ids):
${"{ROSTER}"}

Return only the structured plan.`;

export const SYNTHESIS_INSTRUCTIONS = `# Web app: synthesis step

You are in the web app. You already planned this question and the experts you picked have answered in parallel; their answers are in the user message. This request is step 3: write the **one combined answer** for the client, following step 6 (Synthesize) of your Process and your final answer format. Settle disagreements yourself and say how. There is no second round in the web app: where an expert's handoff was not covered, list it under Open questions or Next steps with the expert to ask. Cite the experts by first name and agent name, and keep their sources and quality labels. Do not mention files you would have saved.`;
