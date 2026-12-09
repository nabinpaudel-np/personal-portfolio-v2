import { useEffect, useState, type ReactNode } from "react";
import { ADAPTERS, type SiteKey } from "../../adapters";
import type { PopupStore } from "../../lib/popup-store";
import { PROVIDERS } from "../../lib/providers";
import type { Provider, Settings, Stats } from "../../lib/settings";

const PRIVACY_URL = "https://paudelnabin.com.np/apps/privacy-policy#prompt-polish";
const HOME_URL = "https://paudelnabin.com.np/apps/prompt-polish";
const IS_MAC = /Mac|iPhone|iPad/.test(navigator.platform);

export function App({ store }: { store: PopupStore }) {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    store.load().then((data) => {
      setSettings(data.settings);
      setStats(data.stats);
    });
    return store.subscribe((change) => {
      if (change.settings) setSettings(change.settings);
      if (change.stats) setStats(change.stats);
    });
  }, [store]);

  if (!settings || !stats) return null;

  const toggleSite = (key: SiteKey) =>
    store.saveSettings({ enabledSites: { ...settings.enabledSites, [key]: !settings.enabledSites[key] } });

  return (
    <main className="space-y-5 p-4">
      <header className="flex items-baseline justify-between gap-3">
        <h1 className="font-display text-lg leading-tight font-bold tracking-tight">
          Prompt <span className="text-accent">Polish</span>
        </h1>
        <span className="font-mono text-xs text-fg-3">v{store.version}</span>
      </header>

      <section aria-labelledby="impact" className="grid grid-cols-2 gap-2">
        <h2 id="impact" className="sr-only">
          Your impact
        </h2>
        <Stat label="Tokens saved" value={stats.tokensSavedTotal} week={stats.week.tokensSaved} />
        <Stat label="Prompts polished" value={stats.promptsPolishedTotal} week={stats.week.promptsPolished} />
      </section>

      <Section title="Show the pill on">
        <ul className="divide-y divide-line-soft overflow-hidden rounded-lg border border-line-soft bg-surface">
          {ADAPTERS.map((a) => (
            <li key={a.key}>
              <Switch checked={settings.enabledSites[a.key]} onChange={() => toggleSite(a.key)}>
                <span className="text-sm font-medium text-fg">{a.label}</span>
                <span className="ml-2 font-mono text-xs text-fg-3">{a.key}</span>
              </Switch>
            </li>
          ))}
        </ul>
      </Section>

      <Engine settings={settings} store={store} />

      <footer className="space-y-3 border-t border-line-soft pt-4">
        <p className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-fg-3">
          <span>
            <Kbd>Alt+P</Kbd> Polish
          </span>
          <span>
            <Kbd>Alt+C</Kbd> Compress
          </span>
          <span>
            <Kbd>{IS_MAC ? "⌘Z" : "Ctrl+Z"}</Kbd> Undo
          </span>
        </p>
        <p className="flex gap-4 text-xs">
          <a className="text-fg-2 underline decoration-line underline-offset-4 hover:text-fg" href={PRIVACY_URL} target="_blank" rel="noreferrer">
            Privacy policy
          </a>
          <a className="text-fg-2 underline decoration-line underline-offset-4 hover:text-fg" href={HOME_URL} target="_blank" rel="noreferrer">
            About this extension
          </a>
        </p>
      </footer>
    </main>
  );
}

function Engine({ settings, store }: { settings: Settings; store: PopupStore }) {
  const [choice, setChoice] = useState<Settings["polishMode"]>(settings.polishMode);
  const [provider, setProvider] = useState<Provider>(settings.byokProvider);
  const [key, setKey] = useState(settings.byokApiKey);
  const [model, setModel] = useState(settings.byokModel);
  const [showKey, setShowKey] = useState(false);
  const [status, setStatus] = useState<{ text: string; tone: "ok" | "error" } | null>(null);

  const savedForProvider = settings.byokApiKey !== "" && settings.byokProvider === provider;
  const p = PROVIDERS[provider];

  const chooseLocal = async () => {
    setChoice("local");
    setStatus(null);
    await store.saveSettings({ polishMode: "local" });
  };

  const chooseByok = async () => {
    setChoice("byok");
    setStatus(null);
    // A key saved earlier switches straight back on.
    if (settings.byokApiKey) await store.saveSettings({ polishMode: "byok" });
  };

  const pickProvider = (next: Provider) => {
    setProvider(next);
    setKey(next === settings.byokProvider ? settings.byokApiKey : "");
    setModel(next === settings.byokProvider ? settings.byokModel : "");
    setStatus(null);
  };

  const save = async () => {
    const trimmed = key.trim();
    if (!trimmed) return setStatus({ text: "Paste your API key first.", tone: "error" });
    // The permission prompt needs the click, so ask before anything else is awaited.
    const granted = await store.requestAccess(p.origin);
    if (!granted) {
      return setStatus({ text: `Chrome didn't grant access to ${p.name}, so the key wasn't saved.`, tone: "error" });
    }
    await store.saveSettings({ polishMode: "byok", byokProvider: provider, byokApiKey: trimmed, byokModel: model.trim() });
    setStatus({ text: `Saved. Polish now uses ${p.name}.`, tone: "ok" });
  };

  const removeKey = async () => {
    await store.saveSettings({ polishMode: "local", byokApiKey: "", byokModel: "" });
    await store.removeAccess(p.origin);
    setChoice("local");
    setKey("");
    setModel("");
    setStatus({ text: "Key removed. Polish uses local templates.", tone: "ok" });
  };

  return (
    <Section title="Polish engine">
      <div role="radiogroup" aria-label="Polish engine" className="space-y-2">
        <Choice checked={choice === "local"} onSelect={chooseLocal} title="Instant local templates" note="Free and offline. Nothing leaves your browser." />
        <Choice
          checked={choice === "byok"}
          onSelect={chooseByok}
          title="Your own API key"
          note="Rewrites with Gemini, OpenAI or Anthropic. Prompts you polish go straight to that provider."
        />
      </div>

      {choice === "byok" && (
        <div className="mt-3 space-y-3 rounded-lg border border-line-soft bg-surface p-3">
          <div className="grid grid-cols-3 gap-1 rounded-md bg-surface-2 p-1" role="radiogroup" aria-label="Provider">
            {(Object.keys(PROVIDERS) as Provider[]).map((id) => (
              <button
                key={id}
                role="radio"
                aria-checked={provider === id}
                onClick={() => pickProvider(id)}
                className={`h-8 rounded text-xs font-semibold transition-colors ${
                  provider === id ? "bg-bg text-fg shadow-sm" : "text-fg-3 hover:text-fg"
                }`}
              >
                {PROVIDERS[id].name}
              </button>
            ))}
          </div>

          <label className="block space-y-1.5">
            <span className="flex items-baseline justify-between text-xs font-medium text-fg-2">
              {p.name} API key
              <a className="font-normal text-accent-text underline underline-offset-2" href={p.keysUrl} target="_blank" rel="noreferrer">
                Get a key
              </a>
            </span>
            <span className="flex gap-1">
              <input
                type={showKey ? "text" : "password"}
                value={key}
                onChange={(e) => setKey(e.target.value)}
                placeholder={p.keyHint}
                autoComplete="off"
                spellCheck={false}
                className="h-9 min-w-0 flex-1 rounded-md border border-line bg-bg px-2.5 font-mono text-xs text-fg placeholder:text-fg-3"
              />
              <button
                type="button"
                onClick={() => setShowKey((s) => !s)}
                className="h-9 rounded-md border border-line px-2.5 text-xs font-medium text-fg-2 hover:text-fg"
                aria-pressed={showKey}
              >
                {showKey ? "Hide" : "Show"}
              </button>
            </span>
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-fg-2">Model (optional)</span>
            <input
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder={p.defaultModel}
              spellCheck={false}
              className="h-9 w-full rounded-md border border-line bg-bg px-2.5 font-mono text-xs text-fg placeholder:text-fg-3"
            />
          </label>

          <div className="flex items-center gap-3">
            <button
              onClick={save}
              className="h-9 rounded-md bg-accent px-4 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover"
            >
              {savedForProvider ? "Update key" : "Save key"}
            </button>
            {savedForProvider && (
              <button onClick={removeKey} className="text-xs font-medium text-fg-3 underline underline-offset-2 hover:text-fg">
                Remove key
              </button>
            )}
          </div>

          <p className="text-xs leading-relaxed text-fg-3">
            The key is stored only in this browser. Prompts go from your browser straight to {p.name}, under your
            account; no other server sees them.
          </p>
        </div>
      )}

      {status && (
        <p
          role="status"
          className={`mt-3 rounded-md px-3 py-2 text-xs leading-relaxed ${
            status.tone === "error" ? "bg-danger-bg text-danger-text" : "bg-accent-soft text-accent-text"
          }`}
        >
          {status.text}
        </p>
      )}
    </Section>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-2 text-xs font-semibold tracking-wide text-fg-3 uppercase">{title}</h2>
      {children}
    </section>
  );
}

function Stat({ label, value, week }: { label: string; value: number; week: number }) {
  return (
    <div className="rounded-lg border border-line-soft bg-surface p-3">
      <p className="text-xs text-fg-3">{label}</p>
      <p className="mt-1 font-display text-2xl leading-none font-bold tabular-nums">{value.toLocaleString()}</p>
      <p className="mt-1.5 text-xs text-fg-3 tabular-nums">{week.toLocaleString()} this week</p>
    </div>
  );
}

function Switch({ checked, onChange, children }: { checked: boolean; onChange: () => void; children: ReactNode }) {
  return (
    <button role="switch" aria-checked={checked} onClick={onChange} className="flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left hover:bg-surface-2">
      <span className="min-w-0 truncate">{children}</span>
      <span aria-hidden className={`relative h-5 w-9 flex-none rounded-full transition-colors ${checked ? "bg-accent" : "bg-line"}`}>
        <span className={`absolute top-0.5 size-4 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-[18px]" : "translate-x-0.5"}`} />
      </span>
    </button>
  );
}

function Choice({ checked, onSelect, title, note }: { checked: boolean; onSelect: () => void; title: string; note: string }) {
  return (
    <button
      role="radio"
      aria-checked={checked}
      onClick={onSelect}
      className={`flex w-full gap-3 rounded-lg border p-3 text-left transition-colors ${
        checked ? "border-accent bg-accent-soft" : "border-line-soft bg-surface hover:border-line"
      }`}
    >
      <span aria-hidden className={`mt-0.5 grid size-4 flex-none place-items-center rounded-full border-2 ${checked ? "border-accent" : "border-line"}`}>
        {checked && <span className="size-1.5 rounded-full bg-accent" />}
      </span>
      <span>
        <span className="block text-sm font-semibold text-fg">{title}</span>
        <span className="mt-0.5 block text-xs leading-relaxed text-fg-3">{note}</span>
      </span>
    </button>
  );
}

function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="rounded border border-line-soft bg-surface px-1 py-0.5 font-mono text-[11px] text-fg-2">{children}</kbd>;
}
