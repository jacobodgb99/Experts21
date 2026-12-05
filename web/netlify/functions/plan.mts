// POST /api/plan: the orchestrator (Marisol) picks the experts for a question and writes their briefs.
import type { Config } from "@netlify/functions";
import { z } from "zod";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { AGENTS, HttpError, asText, getAgent, getClient, handle, jsonResponse, modelOptions, readJson, systemFor } from "../lib/claude";
import { EXPERT_IDS, MAX_EXPERTS, PLAN_INSTRUCTIONS, historyText, readHistory, rosterText } from "../lib/team";

const PlanSchema = z.object({
  restatement: z.string().describe("The question restated in one or two sentences, with the decision it supports."),
  assumptions: z.array(z.string()).describe("Assumptions you are making because the question leaves them open."),
  experts: z
    .array(
      z.object({
        agent: z.enum(EXPERT_IDS).describe("Expert agent id from the list."),
        brief: z.string().describe("The brief for this expert."),
      }),
    )
    .describe(`The experts to consult, 1 to ${MAX_EXPERTS}.`),
});

export default handle(async (req) => {
  const body = await readJson(req);
  const question = asText(body.question, "question", 20_000);
  const history = readHistory(body.history);
  const orchestrator = getAgent("expert-orchestrator");
  const client = getClient();

  const response = await client.beta.messages.parse({
    ...modelOptions(orchestrator, "low"),
    max_tokens: 8000,
    system: systemFor(orchestrator, PLAN_INSTRUCTIONS.replace("{ROSTER}", rosterText())),
    messages: [{ role: "user", content: `${historyText(history)}<client_question>\n${question}\n</client_question>` }],
    output_config: { effort: "low", format: betaZodOutputFormat(PlanSchema) },
  });

  if (response.stop_reason === "refusal") throw new HttpError(422, "The orchestrator declined this question (safety refusal). Try rephrasing it.");
  if (response.stop_reason === "max_tokens") throw new HttpError(502, "The plan was cut off. Try again or ask a narrower question.");
  const plan = response.parsed_output;
  if (!plan) throw new HttpError(502, "The orchestrator returned a plan that could not be read. Try again.");

  // De-duplicate, cap, and attach first names for the UI.
  const seen = new Set<string>();
  const experts = plan.experts
    .filter((e) => !seen.has(e.agent) && seen.add(e.agent))
    .slice(0, MAX_EXPERTS)
    .map((e) => ({ agent: e.agent, firstName: AGENTS[e.agent].firstName, brief: e.brief }));
  if (experts.length === 0) throw new HttpError(502, "The orchestrator did not pick any experts. Try rephrasing the question.");

  return jsonResponse(200, { restatement: plan.restatement, assumptions: plan.assumptions, experts, model: response.model });
});

export const config: Config = { path: "/api/plan" };
