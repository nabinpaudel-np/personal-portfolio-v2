import type { SiteKey } from "../adapters/types";

/**
 * Everything the extension keeps lives in chrome.storage.local under two keys, `settings` and `stats`.
 * Nothing is synced or sent anywhere. The shape follows the v1 spec, plus `byokModel` (so a retired model
 * name can be changed without an update) and `stats.week` (for the popup's "this week" numbers).
 */

export type Provider = "gemini" | "openai" | "anthropic";

export type Settings = {
  polishMode: "local" | "byok";
  byokProvider: Provider;
  /** The user's own API key. Stored only in this browser's local extension storage. */
  byokApiKey: string;
  /** Empty means the provider's default model (see lib/providers.ts). */
  byokModel: string;
  enabledSites: Record<SiteKey, boolean>;
};

export type Stats = {
  tokensSavedTotal: number;
  promptsPolishedTotal: number;
  /** Counts for the current week, which starts on Monday. */
  week: { start: string; tokensSaved: number; promptsPolished: number };
};

export const DEFAULT_SETTINGS: Settings = {
  polishMode: "local",
  byokProvider: "gemini",
  byokApiKey: "",
  byokModel: "",
  enabledSites: {
    "chatgpt.com": true,
    "claude.ai": true,
    "gemini.google.com": true,
    "perplexity.ai": true,
    "chat.deepseek.com": true,
  },
};

export function emptyStats(now = new Date()): Stats {
  return { tokensSavedTotal: 0, promptsPolishedTotal: 0, week: { start: weekStart(now), tokensSaved: 0, promptsPolished: 0 } };
}

/** Monday of this week as YYYY-MM-DD, in local time. */
export function weekStart(now = new Date()): string {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Stored values merged over the defaults, so a setting added in a later version has a value. */
export function withDefaults(stored: Partial<Settings> | undefined): Settings {
  return {
    ...DEFAULT_SETTINGS,
    ...stored,
    enabledSites: { ...DEFAULT_SETTINGS.enabledSites, ...stored?.enabledSites },
  };
}

/** The stats with the week rolled over if a new one has started. */
export function currentStats(stored: Partial<Stats> | undefined, now = new Date()): Stats {
  const base = { ...emptyStats(now), ...stored };
  const start = weekStart(now);
  if (base.week?.start !== start) base.week = { start, tokensSaved: 0, promptsPolished: 0 };
  return base as Stats;
}

export function addToStats(stats: Stats, delta: { tokensSaved?: number; polished?: number }, now = new Date()): Stats {
  const s = currentStats(stats, now);
  const saved = Math.max(0, Math.round(delta.tokensSaved ?? 0));
  const polished = Math.max(0, Math.round(delta.polished ?? 0));
  return {
    tokensSavedTotal: s.tokensSavedTotal + saved,
    promptsPolishedTotal: s.promptsPolishedTotal + polished,
    week: { start: s.week.start, tokensSaved: s.week.tokensSaved + saved, promptsPolished: s.week.promptsPolished + polished },
  };
}
