import { createRoot } from "react-dom/client";
import type { SiteAdapter } from "../src/adapters";
import { readText, replaceText, sameText, type ReplaceStrategy } from "../src/adapters/dom";
import { FloatingPill } from "../src/components/FloatingPill";
import { polishLocal } from "../src/engines/localPolisher";
import { estimateTokens, type PillServices } from "../src/lib/services";
import { DEFAULT_SETTINGS, type Settings } from "../src/lib/settings";
import pillCss from "../src/entrypoints/content/pill.css?inline";
import { LexicalEditor, ProseMirrorEditor, QuillEditor, ReactTextarea, probes } from "./editors";

createRoot(document.getElementById("root")!).render(
  <div className="grid">
    <ReactTextarea />
    <ProseMirrorEditor />
    <QuillEditor />
    <LexicalEditor />
  </div>,
);

/* The pill, as the content script mounts it, with stand-in services. */
const harnessAdapter: SiteAdapter = {
  key: "chatgpt.com",
  label: "Harness",
  hosts: [location.hostname],
  inputSelectors: ["#chat-input", '#prompt-textarea[contenteditable="true"]', '.ql-editor[contenteditable="true"]', "#ask-input"],
  composerSelectors: [".composer"],
};

let settings: Settings = structuredClone(DEFAULT_SETTINGS);
const listeners = new Set<(s: Settings) => void>();
const recorded: { tokensSaved?: number; polished?: number }[] = [];
const services: PillServices = {
  getSettings: async () => settings,
  onSettingsChange: (cb) => {
    listeners.add(cb);
    return () => listeners.delete(cb);
  },
  countTokens: async (texts) => texts.map(estimateTokens),
  polishRemote: async (text, mode) => {
    await new Promise((r) => setTimeout(r, 800));
    if (text.includes("fail")) return { ok: false, error: "OpenAI rejected the API key. Check it in the extension popup." };
    return { ok: true, text: `[remote ${mode}]\n${polishLocal(text, mode).text}` };
  },
  record: (delta) => recorded.push(delta),
};
function setSettings(patch: Partial<Settings>) {
  settings = { ...settings, ...patch };
  listeners.forEach((cb) => cb(settings));
}

const host = document.createElement("prompt-polish-pill");
document.body.append(host);
const shadow = host.attachShadow({ mode: "open" });
const style = document.createElement("style");
style.textContent = pillCss;
const container = document.createElement("div");
shadow.append(style, container);
createRoot(container).render(<FloatingPill adapter={harnessAdapter} services={services} />);

const CASES = {
  "one line": "Explain how DNS caching works.",
  template: [
    "Act as an expert B2B SaaS copywriter.",
    "",
    "Task: Write a cold outreach email for my SaaS product.",
    "",
    "Requirements:",
    "- Keep it under 120 words with a compelling, low-friction subject line.",
    "- Avoid generic buzzwords and fluff.",
  ].join("\n"),
  code: ["Fix this:", "```js", "function f(a,  b) {", "    return a + b;", "}", "```", "", "", "Keep the API."].join("\n"),
  long: Array.from({ length: 60 }, (_, i) => `Line ${i + 1}: the quick brown fox jumps over the lazy dog.`).join("\n"),
} satisfies Record<string, string>;

type Row = {
  editor: string;
  case: string;
  strategy: ReplaceStrategy | "setter" | null;
  screen: boolean;
  model: boolean;
  send: boolean;
  modelText?: string;
};

/** Each case, then put the first text back (what Undo does). Run from the console or a test driver. */
async function runHarness(only?: string[]): Promise<Row[]> {
  const rows: Row[] = [];
  for (const probe of probes.filter((p) => !only || only.includes(p.name))) {
    const el = probe.element();
    const cases = Object.entries(CASES);
    for (const [name, text] of [...cases, ["undo → one line", CASES["one line"]] as const]) {
      const strategy = await replaceText(el, text);
      await new Promise((r) => setTimeout(r, 30));
      const model = probe.model();
      const ok = sameText(model, text);
      rows.push({
        editor: probe.name,
        case: name,
        strategy,
        screen: sameText(readText(el), text),
        model: ok,
        send: probe.sendEnabled(),
        ...(ok ? {} : { modelText: model }),
      });
    }
  }
  return rows;
}

Object.assign(window, { runHarness, probes, readText, replaceText, setSettings, recorded, pillShadow: shadow });
