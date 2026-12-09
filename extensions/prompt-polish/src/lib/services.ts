import type { PolishMode } from "../engines/localPolisher";
import type { Settings } from "./settings";

/**
 * What the floating pill needs from the extension. The content script wires these to chrome.storage and
 * the background worker (lib/extension-services.ts); the test harness passes stubs, so the pill can be
 * tried on a plain page.
 */
export interface PillServices {
  getSettings(): Promise<Settings>;
  /** Calls back whenever settings change (from the popup); returns an unsubscribe function. */
  onSettingsChange(callback: (settings: Settings) => void): () => void;
  /** Exact token counts, worked out in the background worker. */
  countTokens(texts: string[]): Promise<number[]>;
  /** Polish with the user's own API key. Only called when settings.polishMode is "byok". */
  polishRemote(text: string, mode: PolishMode): Promise<RemoteResult>;
  /** Add to the popup's numbers. */
  record(delta: { tokensSaved?: number; polished?: number }): void;
}

export type RemoteResult = { ok: true; text: string } | { ok: false; error: string };

/** Messages from the content script and popup to the background worker. */
export type Message =
  | { type: "count-tokens"; texts: string[] }
  | { type: "polish-remote"; text: string; mode: PolishMode }
  | { type: "record"; tokensSaved?: number; polished?: number };

/** A rough count (about 4 characters per token), used only if the background worker can't answer. */
export function estimateTokens(text: string): number {
  if (!text) return 0;
  const words = text.match(/\S+/g)?.length ?? 0;
  return Math.max(words, Math.round(text.length / 4));
}
