import type { SiteAdapter } from "./types";

/** Perplexity: a Lexical editor (#ask-input); older versions used a plain <textarea>. */
export const perplexity: SiteAdapter = {
  key: "perplexity.ai",
  label: "Perplexity",
  hosts: ["www.perplexity.ai", "perplexity.ai"],
  inputSelectors: [
    '#ask-input[contenteditable="true"]',
    'div[contenteditable="true"][data-lexical-editor="true"]',
    "textarea[placeholder]",
  ],
};
