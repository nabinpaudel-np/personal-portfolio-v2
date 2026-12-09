import { browser } from "wxt/browser";
import type { PolishMode } from "../engines/localPolisher";
import { estimateTokens, type Message, type PillServices, type RemoteResult } from "./services";
import { withDefaults, type Settings } from "./settings";

function send<T>(message: Message): Promise<T> {
  return browser.runtime.sendMessage(message) as Promise<T>;
}

/** The real services: chrome.storage for settings, the background worker for tokens, API calls and stats. */
export const extensionServices: PillServices = {
  async getSettings() {
    const { settings } = await browser.storage.local.get("settings");
    return withDefaults(settings as Partial<Settings> | undefined);
  },

  onSettingsChange(callback) {
    const listener = (changes: Record<string, { newValue?: unknown }>, area: string) => {
      if (area === "local" && changes.settings) callback(withDefaults(changes.settings.newValue as Partial<Settings>));
    };
    browser.storage.onChanged.addListener(listener);
    return () => browser.storage.onChanged.removeListener(listener);
  },

  async countTokens(texts) {
    try {
      const counts = await send<number[] | undefined>({ type: "count-tokens", texts });
      if (Array.isArray(counts) && counts.length === texts.length) return counts;
    } catch {
      // The extension was reloaded or updated under this page; fall through to an estimate.
    }
    return texts.map(estimateTokens);
  },

  async polishRemote(text: string, mode: PolishMode) {
    try {
      return await send<RemoteResult>({ type: "polish-remote", text, mode });
    } catch {
      return { ok: false, error: "The extension was updated. Reload this page and try again." };
    }
  },

  record(delta) {
    send({ type: "record", ...delta }).catch(() => {});
  },
};
