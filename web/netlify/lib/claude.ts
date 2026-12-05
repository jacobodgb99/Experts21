// Shared server-side code for the Netlify Functions. This is the only place the
// Anthropic API key is read; it never reaches the browser.
import Anthropic from "@anthropic-ai/sdk";
import { timingSafeEqual } from "node:crypto";
import { AGENTS, RESEARCH, type ServerAgent } from "./generated/prompts";

export { AGENTS };
export type { ServerAgent };

export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

let client: Anthropic | null = null;
export function getClient(): Anthropic {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new HttpError(
      500,
      "ANTHROPIC_API_KEY is not set. In Netlify: Site configuration > Environment variables > add ANTHROPIC_API_KEY, then redeploy.",
    );
  }
  client ??= new Anthropic({ apiKey, maxRetries: 2 });
  return client;
}

/** Optional shared passcode so strangers who find the URL can't spend your API credits. */
export function checkPasscode(req: Request): void {
  const expected = process.env.APP_PASSCODE;
  if (!expected) return;
  const given = req.headers.get("x-app-passcode") ?? "";
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) throw new HttpError(401, "Passcode required or incorrect.");
}

export function getAgent(id: unknown): ServerAgent & { id: string } {
  if (typeof id !== "string" || !Object.hasOwn(AGENTS, id)) throw new HttpError(400, `Unknown agent: ${String(id)}`);
  return { id, ...AGENTS[id] };
}

/** System prompt: research first (identical for every agent, so it can be cached and shared), then the agent. */
export function systemFor(agent: ServerAgent, extra?: string): Anthropic.Beta.BetaTextBlockParam[] {
  const blocks: Anthropic.Beta.BetaTextBlockParam[] = [
    { type: "text", text: RESEARCH, cache_control: { type: "ephemeral" } },
    { type: "text", text: agent.prompt, cache_control: { type: "ephemeral" } },
  ];
  if (extra) blocks.push({ type: "text", text: extra });
  return blocks;
}

/**
 * Model-specific request options. Opus and Sonnet get server-side refusal fallbacks
 * (`fallbacks: "default"`); Haiku 5.5 has no server-side fallback, so it gets none.
 */
export function modelOptions(agent: ServerAgent, effort: "low" | "medium" | "high") {
  const base = { model: agent.modelId, output_config: { effort } };
  if (agent.model === "haiku") return base;
  return {
    ...base,
    betas: ["server-side-fallback-2026-07-01"] as Anthropic.Beta.AnthropicBeta[],
    fallbacks: "default" as const,
  };
}

export async function readJson(req: Request): Promise<Record<string, unknown>> {
  if (req.method !== "POST") throw new HttpError(405, "Use POST.");
  const raw = await req.text();
  if (raw.length > 400_000) throw new HttpError(413, "Request too large.");
  try {
    const body = JSON.parse(raw);
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error();
    return body;
  } catch {
    throw new HttpError(400, "Body must be a JSON object.");
  }
}

export function asText(value: unknown, field: string, max: number): string {
  if (typeof value !== "string" || !value.trim()) throw new HttpError(400, `${field} must be a non-empty string.`);
  if (value.length > max) throw new HttpError(413, `${field} is longer than ${max} characters.`);
  return value;
}

export function errorMessage(err: unknown): { status: number; message: string } {
  if (err instanceof HttpError) return { status: err.status, message: err.message };
  if (err instanceof Anthropic.AuthenticationError)
    return { status: 500, message: "The Anthropic API rejected the API key. Check ANTHROPIC_API_KEY in Netlify and redeploy." };
  if (err instanceof Anthropic.PermissionDeniedError)
    return { status: 500, message: "This API key has no access to the requested model." };
  if (err instanceof Anthropic.RateLimitError)
    return { status: 429, message: "Rate limited by the Anthropic API. Wait a minute and try again." };
  if (err instanceof Anthropic.BadRequestError) return { status: 400, message: `Anthropic API rejected the request: ${err.message}` };
  if (err instanceof Anthropic.APIError) return { status: 502, message: `Anthropic API error (${err.status ?? "network"}): ${err.message}` };
  console.error(err);
  return { status: 500, message: "Unexpected server error." };
}

export function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

export type StreamEvent =
  | { type: "start"; agent: string; firstName: string; model: string }
  | { type: "text"; text: string }
  | { type: "fallback"; from: string; to: string }
  | { type: "done"; stopReason: string | null; model: string; usage: unknown }
  | { type: "error"; message: string };

/**
 * Streams one Claude response to the browser as newline-delimited JSON events.
 * If the platform cuts the function off, the browser sees the stream end without a
 * "done" event and tells the user the answer was cut short.
 */
export function streamAnswer(
  agent: ServerAgent & { id: string },
  params: {
    system: Anthropic.Beta.BetaTextBlockParam[];
    messages: Anthropic.Beta.BetaMessageParam[];
    maxTokens: number;
    effort: "low" | "medium" | "high";
  },
): Response {
  const anthropic = getClient(); // throws before streaming starts if the key is missing
  const encoder = new TextEncoder();

  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (e: StreamEvent) => controller.enqueue(encoder.encode(JSON.stringify(e) + "\n"));
      send({ type: "start", agent: agent.id, firstName: agent.firstName, model: agent.modelId });
      try {
        const stream = anthropic.beta.messages.stream({
          ...modelOptions(agent, params.effort),
          max_tokens: params.maxTokens,
          system: params.system,
          messages: params.messages,
        });
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            send({ type: "text", text: event.delta.text });
          } else if (event.type === "content_block_start" && event.content_block.type === "fallback") {
            send({ type: "fallback", from: event.content_block.from.model, to: event.content_block.to.model });
          }
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") {
          send({
            type: "error",
            message:
              "The model declined to answer this request (safety refusal). Try rephrasing the question." +
              (final.stop_details?.explanation ? ` (${final.stop_details.explanation})` : ""),
          });
        }
        send({ type: "done", stopReason: final.stop_reason, model: final.model, usage: final.usage });
      } catch (err) {
        send({ type: "error", message: errorMessage(err).message });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(body, {
    headers: {
      "content-type": "application/x-ndjson; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    },
  });
}

/** Wraps a handler so validation and config errors come back as JSON with the right status. */
export function handle(fn: (req: Request) => Promise<Response>) {
  return async (req: Request): Promise<Response> => {
    try {
      checkPasscode(req);
      return await fn(req);
    } catch (err) {
      const { status, message } = errorMessage(err);
      return jsonResponse(status, { error: message });
    }
  };
}
