import { browser } from "wxt/browser";
import { currentStats, withDefaults, type Settings, type Stats } from "./settings";

/** What the popup reads and writes. The extension uses chrome.storage; the harness passes a stub. */
export interface PopupStore {
  version: string;
  load(): Promise<{ settings: Settings; stats: Stats }>;
  subscribe(callback: (change: { settings?: Settings; stats?: Stats }) => void): () => void;
  saveSettings(patch: Partial<Settings>): Promise<void>;
  /** Ask Chrome for access to an API host. Must be the first await in a click handler. */
  requestAccess(origin: string): Promise<boolean>;
  removeAccess(origin: string): Promise<void>;
}

export const extensionStore: PopupStore = {
  version: browser.runtime.getManifest().version,

  async load() {
    const { settings, stats } = await browser.storage.local.get(["settings", "stats"]);
    return {
      settings: withDefaults(settings as Partial<Settings> | undefined),
      stats: currentStats(stats as Partial<Stats> | undefined),
    };
  },

  subscribe(callback) {
    const listener = (changes: Record<string, { newValue?: unknown }>, area: string) => {
      if (area !== "local") return;
      callback({
        settings: changes.settings ? withDefaults(changes.settings.newValue as Partial<Settings>) : undefined,
        stats: changes.stats ? currentStats(changes.stats.newValue as Partial<Stats>) : undefined,
      });
    };
    browser.storage.onChanged.addListener(listener);
    return () => browser.storage.onChanged.removeListener(listener);
  },

  async saveSettings(patch) {
    const { settings } = await browser.storage.local.get("settings");
    await browser.storage.local.set({ settings: { ...withDefaults(settings as Partial<Settings> | undefined), ...patch } });
  },

  requestAccess(origin) {
    return browser.permissions.request({ origins: [origin] });
  },

  async removeAccess(origin) {
    await browser.permissions.remove({ origins: [origin] });
  },
};
