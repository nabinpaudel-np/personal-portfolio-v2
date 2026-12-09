import type { ReplaceStrategy } from "./dom";

/** The keys used for per-site switches in settings (see lib/settings.ts). */
export type SiteKey = "chatgpt.com" | "claude.ai" | "gemini.google.com" | "perplexity.ai" | "chat.deepseek.com";

export interface SiteAdapter {
  key: SiteKey;
  /** Shown in the popup's site list. */
  label: string;
  /** Hostnames this adapter runs on. */
  hosts: string[];
  /** The prompt box, most specific first. */
  inputSelectors: string[];
  /** The rounded box around the prompt box, when the site has a stable one. Otherwise it's found by looking. */
  composerSelectors?: string[];
  /** How to put text in this site's editor, in order of preference (see adapters/dom.ts). */
  strategies?: ReplaceStrategy[];
}
