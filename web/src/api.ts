// Browser side of the API. It only talks to our own Netlify Functions (/api/*);
// the Anthropic API key lives in those functions and never reaches the browser.
const PASSCODE_KEY = "experts21.passcode";

export class PasscodeError extends Error {}

export function getPasscode(): string {
  return localStorage.getItem(PASSCODE_KEY) ?? "";
}
export function setPasscode(value: string) {
  localStorage.setItem(PASSCODE_KEY, value);
}

async function post(path: string, body: unknown, signal?: AbortSignal): Promise<Response> {
  const res = await fetch(path, {
    method: "POST",
    headers: { "content-type": "application/json", "x-app-passcode": getPasscode() },
    body: JSON.stringify(body),
    signal,
  });
  if (res.status === 401) throw new PasscodeError("Passcode required.");
  if (!res.ok) {
    let message = `Request failed (${res.status}).`;
    try {
      const data = await res.json();
      if (data?.error) message = data.error;
    } catch {
      if (res.status === 404) message = "API not found. Run the app with `netlify dev` locally, or deploy it to Netlify.";
    }
    throw new Error(message);
  }
  return res;
}

export async function postJson<T>(path: string, body: unknown, signal?: AbortSignal): Promise<T> {
  const res = await post(path, body, signal);
  return (await res.json()) as T;
}

export type StreamEvent =
  | { type: "start"; agent: string; firstName: string; model: string }
  | { type: "text"; text: string }
  | { type: "fallback"; from: string; to: string }
  | { type: "done"; stopReason: string | null; model: string }
  | { type: "error"; message: string };

export interface StreamResult {
  text: string;
  status: "done" | "cut" | "error";
  error?: string;
  model?: string;
  fallback?: string;
}

/** Reads the newline-delimited JSON stream from a function, calling onText as text arrives. */
export async function streamPost(
  path: string,
  body: unknown,
  onText: (fullText: string) => void,
  signal?: AbortSignal,
): Promise<StreamResult> {
  const res = await post(path, body, signal);
  if (!res.body) throw new Error("No response body.");
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  const result: StreamResult = { text: "", status: "cut" };

  const handle = (line: string) => {
    if (!line.trim()) return;
    let e: StreamEvent;
    try {
      e = JSON.parse(line);
    } catch {
      return;
    }
    if (e.type === "text") {
      result.text += e.text;
      onText(result.text);
    } else if (e.type === "start") result.model = e.model;
    else if (e.type === "fallback") result.fallback = `${e.from} declined; answered by ${e.to}`;
    else if (e.type === "error") {
      result.status = "error";
      result.error = e.message;
    } else if (e.type === "done") {
      result.model = e.model;
      if (result.status !== "error") result.status = e.stopReason === "max_tokens" ? "cut" : "done";
      if (e.stopReason === "max_tokens") result.error = "The answer hit its length limit.";
    }
  };

  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let nl: number;
    while ((nl = buffer.indexOf("\n")) >= 0) {
      handle(buffer.slice(0, nl));
      buffer = buffer.slice(nl + 1);
    }
  }
  handle(buffer);
  if (result.status === "cut" && !result.error) {
    result.error = "The answer was cut off, probably by the hosting time limit. Ask a narrower question or say “continue”.";
  }
  return result;
}
