import { useState } from "react";
import { createRoot } from "react-dom/client";
import type { SiteAdapter } from "../src/adapters";
import { FloatingPill } from "../src/components/FloatingPill";
import pillCss from "../src/entrypoints/content/pill.css?inline";
import { estimateTokens, type PillServices } from "../src/lib/services";
import { DEFAULT_SETTINGS } from "../src/lib/settings";

/* See showcase.html. Each scene sets the prompt, then drives the real pill the way a person would. */
const scene = new URLSearchParams(location.search).get("scene") ?? "menu";

const LONG_PROMPT = [
  "Hi there! I hope you're doing well. So basically, I was wondering if you could please help me write a short summary of the meeting notes below for my manager.",
  "It's important to note that the summary should be really, really short, and due to the fact that she is busy, please keep it under 100 words.",
  "In order to make it useful, list each and every decision and who owns it, and also each and every open question, because the team will actually read it on a daily basis.",
  "",
  "Q3 launch sync, Oct 14",
  "- Ship date moved to Nov 3 (Priya)",
  "- Pricing page copy: final by Oct 20 (Sam)",
  "- Beta feedback: the onboarding checklist is too long; cut it to five steps (Alex)",
  "- Open question: do we keep the free tier at 3 projects or raise it to 5?",
  "- Open question: who writes the launch post, marketing or the founders?",
  "",
  "I know this is basically a lot to ask, but I would really like you to make sure that nothing important is left out. Thanks so much in advance, any help would be greatly appreciated!",
].join("\n");

const START: Record<string, string> = { compress: LONG_PROMPT, essay: "write me essay on ethical use of ai" };

/** The conversation above the prompt box: [the person's message, the assistant's reply]. */
const CHAT: Record<string, [string, string]> = {
  essay: [
    "I have an essay due on Friday and I don't know where to start.",
    "Let's get it done. Tell me the topic and what your teacher asked for, and we'll plan it together.",
  ],
};
const [ASKED, REPLY] = CHAT[scene] ?? [
  "We launch next month. Can you help me with the outreach?",
  "Happy to. Tell me who you’re writing to and what you’d like them to do, and I’ll draft the emails and a short follow-up sequence.",
];

function Chat() {
  const [text, setText] = useState(START[scene] ?? "write cold email for my saas");
  return (
    <>
      <p className="msg-user">{ASKED}</p>
      <p className="msg-ai">{REPLY}</p>
      <div className="composer">
        <textarea id="prompt" value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask anything" autoFocus />
        <div className="tools">
          <span className="plus" aria-hidden>
            +
          </span>
          <button className="send" disabled={!text.trim()} aria-label="Send">
            ↑
          </button>
        </div>
      </div>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<Chat />);

const adapter: SiteAdapter = {
  key: "chat.deepseek.com",
  label: "Showcase",
  hosts: [location.hostname],
  inputSelectors: ["#prompt"],
  composerSelectors: [".composer"],
};
const services: PillServices = {
  getSettings: async () => DEFAULT_SETTINGS,
  onSettingsChange: () => () => {},
  countTokens: async (texts) => texts.map(estimateTokens),
  polishRemote: async () => ({ ok: false, error: "Not in the showcase." }),
  record: () => {},
};

const host = document.createElement("prompt-polish-pill");
document.body.append(host);
const shadow = host.attachShadow({ mode: "open" });
const style = document.createElement("style");
style.textContent = pillCss;
const container = document.createElement("div");
shadow.append(style, container);
createRoot(container).render(<FloatingPill adapter={adapter} services={services} />);

/** Resolves once `root` contains `selector` (React renders after this module has run). */
function whenShown<T extends Element>(root: ParentNode, selector: string): Promise<T> {
  return new Promise((resolve) => {
    const timer = setInterval(() => {
      const el = root.querySelector<T>(selector);
      if (el) {
        clearInterval(timer);
        resolve(el);
      }
    }, 50);
  });
}
const whenPill = (selector: string) => whenShown<HTMLElement>(shadow, selector);
const whenTrue = (check: () => boolean) =>
  new Promise<void>((resolve) => {
    const timer = setInterval(() => check() && (clearInterval(timer), resolve()), 50);
  });

const prompt = () => document.querySelector<HTMLTextAreaElement>("#prompt")!;
const pressAlt = (code: "KeyP" | "KeyC") =>
  prompt().dispatchEvent(new KeyboardEvent("keydown", { code, key: code.at(-1)!.toLowerCase(), altKey: true, bubbles: true }));

async function play() {
  const input = await whenShown<HTMLTextAreaElement>(document, "#prompt");
  input.focus();
  input.setSelectionRange(input.value.length, input.value.length);
  if (scene === "menu") {
    (await whenPill(".pp-caret")).click();
  } else if (scene === "polished" || scene === "essay") {
    await whenPill(".pp-main");
    pressAlt("KeyP");
    // The essay brief is taller than the box: show its end, the slots to fill in.
    if (scene === "essay") await whenTrue(() => input.value.startsWith("Act as")).then(() => (input.scrollTop = input.scrollHeight));
  }
  // "compress": the pill already offers to save tokens; leave it there.
}

play();
