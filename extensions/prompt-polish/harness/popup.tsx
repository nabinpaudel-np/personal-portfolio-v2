import { createRoot } from "react-dom/client";
import { App } from "../src/entrypoints/popup/App";
import "./popup.css";
import type { PopupStore } from "../src/lib/popup-store";
import { DEFAULT_SETTINGS, weekStart, type Settings, type Stats } from "../src/lib/settings";

/* The popup with an in-memory store, so it can be looked at outside the extension (/popup.html). */
let settings: Settings = structuredClone(DEFAULT_SETTINGS);
let stats: Stats = {
  tokensSavedTotal: 18432,
  promptsPolishedTotal: 127,
  week: { start: weekStart(), tokensSaved: 2310, promptsPolished: 14 },
};
const listeners = new Set<(change: { settings?: Settings; stats?: Stats }) => void>();
const granted = new Set<string>();
/** Set to false from the console to see the "access not granted" message. */
let grantAccess = true;

const store: PopupStore = {
  version: "1.0.0",
  load: async () => ({ settings, stats }),
  subscribe(callback) {
    listeners.add(callback);
    return () => listeners.delete(callback);
  },
  async saveSettings(patch) {
    settings = { ...settings, ...patch };
    listeners.forEach((cb) => cb({ settings }));
  },
  async requestAccess(origin) {
    if (grantAccess) granted.add(origin);
    return grantAccess;
  },
  async removeAccess(origin) {
    granted.delete(origin);
  },
};

createRoot(document.getElementById("root")!).render(<App store={store} />);

Object.assign(window, {
  popupState: () => ({ settings, stats, granted: [...granted] }),
  setGrantAccess: (value: boolean) => (grantAccess = value),
  setStats: (next: Stats) => {
    stats = next;
    listeners.forEach((cb) => cb({ stats }));
  },
});
