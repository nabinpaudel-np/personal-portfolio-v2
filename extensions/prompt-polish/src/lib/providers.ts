import type { PolishMode } from "../engines/localPolisher";
import type { Provider } from "./settings";

/**
 * Polish with the user's own API key (BYOK). Called only from the background worker, straight to the
 * provider's API: there is no server of ours in between. Each provider's host is an optional permission,
 * granted when the user saves a key in the popup.
 */

export const PROVIDERS: Record<Provider, { name: string; origin: string; defaultModel: string; keyHint: string; keysUrl: string }> = {
  gemini: {
    name: "Gemini",
    origin: "https://generativelanguage.googleapis.com/*",
    defaultModel: "gemini-3.5-flash-lite",
    keyHint: "AIza…",
    keysUrl: "https://aistudio.google.com/apikey",
  },
  openai: {
    name: "OpenAI",
    origin: "https://api.openai.com/*",
    defaultModel: "gpt-6-luna",
    keyHint: "sk-…",
    keysUrl: "https://platform.openai.com/api-keys",
  },
  anthropic: {
    name: "Anthropic",
    origin: "https://api.anthropic.com/*",
    defaultModel: "claude-haiku-5-5",
    keyHint: "sk-ant-…",
    keysUrl: "https://console.anthropic.com/settings/keys",
  },
};

const MODE_GUIDANCE: Record<PolishMode, string> = {
  general:
    "Structure it as: a one-line role (\"Act as …\"), the task, a short list of requirements, and a line for context. Keep it compact.",
  coding:
    "Shape it for a coding assistant: the task, the language or framework, expected versus actual behavior for bugs, constraints, and what the answer should include (root cause, corrected code, edge cases).",
  reasoning:
    "Ask the assistant to restate the problem, list assumptions, reason step by step, check its work, and end with a short final answer.",
  concise:
    "Keep it short: the request first, then a line asking for a direct, concise answer with no preamble.",
};

export function systemPrompt(mode: PolishMode): string {
  return [
    "You rewrite prompts that people are about to send to an AI chat assistant, so they get a better answer.",
    "Keep the person's intent, facts, numbers, names, constraints, code, links and language exactly. Don't answer the prompt and don't add facts.",
    "Make it clear and specific. Where an important detail is missing, add a short placeholder in [square brackets] for the person to fill in.",
    'If you add placeholders, end the prompt with this line, word for word (for an image or design, put it right after the task instead, since image tools start straight away): "Before you start: anything still in [square brackets] is a blank I haven\'t filled in, even if it shows examples, so don\'t pick one for me. If any are left, don\'t answer yet. Ask me for them in one short numbered list, and tell me I can reply \"skip\" to get a general answer based on sensible assumptions, which you\'ll state. If everything is filled in, go ahead."',
    "For school or university work (essays, assignments, research, studying), add placeholders for the question, level, length and citation style where they're missing, and ask the assistant to explain its working so the person learns from the answer.",
    MODE_GUIDANCE[mode],
    "Return only the rewritten prompt: no preamble, no explanation, no surrounding quotes or code fences.",
  ].join("\n");
}

export type ProviderResult = { ok: true; text: string } | { ok: false; error: string };

export async function polishWithProvider(
  provider: Provider,
  apiKey: string,
  model: string,
  text: string,
  mode: PolishMode,
): Promise<ProviderResult> {
  const p = PROVIDERS[provider];
  const system = systemPrompt(mode);
  const useModel = model.trim() || p.defaultModel;

  let url: string;
  let init: RequestInit;
  if (provider === "gemini") {
    url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(useModel)}:generateContent`;
    init = {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: [{ role: "user", parts: [{ text }] }],
        generationConfig: { temperature: 0.3 },
      }),
    };
  } else if (provider === "openai") {
    url = "https://api.openai.com/v1/responses";
    init = {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: useModel,
        input: [
          { role: "developer", content: system },
          { role: "user", content: text },
        ],
        max_output_tokens: 4096,
      }),
    };
  } else {
    url = "https://api.anthropic.com/v1/messages";
    init = {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        // Required for calls that carry a browser Origin header, which an extension's requests do.
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify({
        model: useModel,
        max_tokens: 4096,
        system,
        messages: [{ role: "user", content: text }],
      }),
    };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 45_000);
  let response: Response;
  try {
    response = await fetch(url, { ...init, signal: controller.signal });
  } catch (e) {
    clearTimeout(timer);
    const aborted = e instanceof DOMException && e.name === "AbortError";
    return { ok: false, error: aborted ? `${p.name} took too long to answer. Try again.` : `Couldn't reach ${p.name}. Check your connection.` };
  }
  clearTimeout(timer);

  let body: any = null;
  try {
    body = await response.json();
  } catch {
    // Some errors come back as plain text.
  }

  if (!response.ok) return { ok: false, error: describeError(p.name, response.status, body) };

  const out = extractText(provider, body)?.trim();
  if (!out) return { ok: false, error: `${p.name} returned an empty answer. Try again or switch to local templates.` };
  return { ok: true, text: stripWrapping(out) };
}

function extractText(provider: Provider, body: any): string | undefined {
  if (provider === "gemini") {
    return body?.candidates?.[0]?.content?.parts?.map((part: any) => part?.text ?? "").join("");
  }
  if (provider === "openai") {
    if (typeof body?.output_text === "string") return body.output_text;
    return (body?.output ?? [])
      .filter((item: any) => item?.type === "message")
      .flatMap((item: any) => item.content ?? [])
      .filter((part: any) => part?.type === "output_text")
      .map((part: any) => part.text)
      .join("");
  }
  return (body?.content ?? [])
    .filter((block: any) => block?.type === "text")
    .map((block: any) => block.text)
    .join("");
}

/** Models sometimes wrap the prompt in quotes or a code fence despite being told not to. */
function stripWrapping(text: string): string {
  const fenced = text.match(/^```[\w-]*\n([\s\S]*?)\n```$/);
  if (fenced?.[1] !== undefined) return fenced[1].trim();
  const quoted = text.match(/^"([\s\S]*)"$/);
  return quoted?.[1] !== undefined ? quoted[1].trim() : text;
}

function describeError(name: string, status: number, body: any): string {
  const detail: string = body?.error?.message ?? body?.message ?? "";
  if (status === 400 && /api key|API_KEY_INVALID/i.test(detail)) return `${name} rejected the API key. Check it in the extension popup.`;
  if (status === 401 || status === 403) return `${name} rejected the API key. Check it in the extension popup.`;
  if (status === 404) return `${name} doesn't know that model. Clear the model field in the popup to use the default.`;
  if (status === 429) return `${name} says you've hit a rate limit or run out of credit. Try again later.`;
  if (status >= 500) return `${name} is having trouble right now. Try again in a minute.`;
  return `${name} returned an error (${status})${detail ? `: ${detail.slice(0, 160)}` : "."}`;
}
