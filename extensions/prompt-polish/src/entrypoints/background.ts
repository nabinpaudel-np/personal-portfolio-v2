import { countTokens } from "gpt-tokenizer/encoding/o200k_base";
import { browser } from "wxt/browser";
import { PROVIDERS, polishWithProvider } from "../lib/providers";
import type { Message, RemoteResult } from "../lib/services";
import { addToStats, currentStats, withDefaults, type Settings, type Stats } from "../lib/settings";

/**
 * The service worker. It holds the tokenizer (o200k_base, as used by current GPT models; about 2.4 MB,
 * so it isn't loaded into every chat page), makes the optional BYOK API calls (no page CORS limits, and
 * the key never enters the page), and is the only writer of the stats.
 */
export default defineBackground(() => {
  browser.runtime.onInstalled.addListener(async () => {
    const stored = await browser.storage.local.get(["settings", "stats"]);
    await browser.storage.local.set({
      settings: withDefaults(stored.settings as Partial<Settings> | undefined),
      stats: currentStats(stored.stats as Partial<Stats> | undefined),
    });
  });

  browser.runtime.onMessage.addListener((message: Message, sender, sendResponse) => {
    // Only this extension's own pages and content scripts talk to the worker.
    if (sender.id !== browser.runtime.id) return false;
    handle(message).then(sendResponse, (error) =>
      sendResponse({ ok: false, error: error instanceof Error ? error.message : String(error) }),
    );
    return true; // the response is sent asynchronously
  });
});

/** Stats writes are queued so two tabs finishing at once don't overwrite each other. */
let statsQueue: Promise<unknown> = Promise.resolve();

async function handle(message: Message): Promise<unknown> {
  switch (message.type) {
    case "count-tokens":
      return message.texts.map((text) => countTokens(text));

    case "record":
      statsQueue = statsQueue.then(async () => {
        const { stats } = await browser.storage.local.get("stats");
        await browser.storage.local.set({ stats: addToStats(currentStats(stats as Partial<Stats> | undefined), message) });
      });
      await statsQueue;
      return { ok: true };

    case "polish-remote": {
      const { settings: stored } = await browser.storage.local.get("settings");
      const settings = withDefaults(stored as Partial<Settings> | undefined);
      const provider = PROVIDERS[settings.byokProvider];
      if (!settings.byokApiKey) return { ok: false, error: "Add your API key in the extension popup first." } satisfies RemoteResult;
      const allowed = await browser.permissions.contains({ origins: [provider.origin] });
      if (!allowed) {
        return {
          ok: false,
          error: `Prompt Polish doesn't have access to ${provider.name} yet. Open the extension popup and save your key again.`,
        } satisfies RemoteResult;
      }
      return polishWithProvider(settings.byokProvider, settings.byokApiKey, settings.byokModel, message.text, message.mode);
    }
  }
}
