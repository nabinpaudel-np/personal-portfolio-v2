import { chatgpt } from "./chatgpt";
import { claude } from "./claude";
import { deepseek } from "./deepseek";
import { deepActiveElement, findComposer, isEditable, isVisible } from "./dom";
import { gemini } from "./gemini";
import { perplexity } from "./perplexity";
import type { SiteAdapter } from "./types";

export type { SiteAdapter, SiteKey } from "./types";

export const ADAPTERS: SiteAdapter[] = [chatgpt, claude, gemini, perplexity, deepseek];

export function adapterFor(hostname: string): SiteAdapter | null {
  return ADAPTERS.find((a) => a.hosts.includes(hostname)) ?? null;
}

/**
 * The prompt box the user is working in: the focused one if it matches the site's selectors, else the
 * lowest visible match (the main composer sits at the bottom of the page). If the site's markup changed
 * and nothing matches, any focused, prompt-sized text box will do.
 */
export function findInput(adapter: SiteAdapter): HTMLElement | null {
  const active = deepActiveElement();
  if (isEditable(active) && isVisible(active) && adapter.inputSelectors.some((s) => active.matches(s))) return active;

  for (const selector of adapter.inputSelectors) {
    const visible = Array.from(document.querySelectorAll<HTMLElement>(selector)).filter(
      (el) => isEditable(el) && isVisible(el),
    );
    if (visible.length) {
      return visible.reduce((low, el) =>
        el.getBoundingClientRect().bottom > low.getBoundingClientRect().bottom ? el : low,
      );
    }
  }

  if (isEditable(active) && isVisible(active) && active.getBoundingClientRect().width >= 240) return active;
  return null;
}

/** The rounded box around the prompt box, which the pill is anchored to. */
export function findAnchor(adapter: SiteAdapter, input: HTMLElement): HTMLElement {
  for (const selector of adapter.composerSelectors ?? []) {
    const box = input.closest<HTMLElement>(selector);
    if (box && isVisible(box) && box.getBoundingClientRect().height < window.innerHeight * 0.8) return box;
  }
  return findComposer(input);
}
