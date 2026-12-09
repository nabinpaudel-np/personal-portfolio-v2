import { useCallback, useEffect, useRef, useState } from "react";
import type { SiteAdapter } from "../adapters";
import { readText, replaceText } from "../adapters/dom";
import { compress } from "../engines/compressor";
import { POLISH_MODES, polishLocal, type PolishMode } from "../engines/localPolisher";
import type { PillServices } from "../lib/services";
import type { Settings } from "../lib/settings";
import { ownEdit, usePromptBox } from "./usePromptBox";

/** Word counts that switch the main button (from the v1 spec). */
const LONG_WORDS = 150;
const UNDO_MS = 5000;
const PILL_GAP = 8;
const PILL_HEIGHT = 32;
/** Roughly the mode menu's height plus its gap; it opens downward when there's less room than this above the pill. */
const MENU_ROOM = 300;
const IS_MAC = /Mac|iPhone|iPad/.test(navigator.platform);

const PROVIDER_NAMES = { gemini: "Gemini", openai: "OpenAI", anthropic: "Anthropic" } as const;

type Notice = { text: string; tone: "info" | "error" };
type Undo = { original: string; applied: string; label: string; pending: { tokensSaved?: number; polished?: number } };

export function FloatingPill({ adapter, services }: { adapter: SiteAdapter; services: PillServices }) {
  const [settings, setSettings] = useState<Settings | null>(null);
  useEffect(() => {
    services.getSettings().then(setSettings);
    return services.onSettingsChange(setSettings);
  }, [services]);

  const enabled = settings?.enabledSites[adapter.key] ?? false;
  const box = usePromptBox(adapter, enabled);

  const words = box.text.match(/\S+/g)?.length ?? 0;
  const kind = !box.text.trim() ? "empty" : words > LONG_WORDS || box.pastedLarge ? "compress" : "polish";

  /* Live "Save ~XX%" for long prompts: compress locally, count tokens in the background worker. */
  const [savings, setSavings] = useState<{ for: string; percent: number } | null>(null);
  useEffect(() => {
    if (kind !== "compress") return;
    const text = box.text;
    const timer = setTimeout(async () => {
      const result = compress(text);
      if (!result.changed) return setSavings({ for: text, percent: 0 });
      const [before = 0, after = 0] = await services.countTokens([text, result.text]);
      setSavings({ for: text, percent: before ? Math.max(0, Math.round(((before - after) / before) * 100)) : 0 });
    }, 300);
    return () => clearTimeout(timer);
  }, [kind, box.text, services]);
  const percent = savings && savings.for === box.text ? savings.percent : null;

  const [busy, setBusy] = useState<string | null>(null);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [undo, setUndo] = useState<Undo | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const undoRef = useRef<Undo | null>(null);
  undoRef.current = undo;
  const undoTimer = useRef(0);
  const noticeTimer = useRef(0);
  const hoverTimer = useRef(0);

  const flash = useCallback((text: string, tone: Notice["tone"] = "info") => {
    clearTimeout(noticeTimer.current);
    setNotice({ text, tone });
    noticeTimer.current = window.setTimeout(() => setNotice(null), tone === "error" ? 6000 : 2500);
  }, []);

  /** Stats count only once the undo window closes without an undo. */
  const commitUndo = useCallback(() => {
    clearTimeout(undoTimer.current);
    const current = undoRef.current;
    if (current) services.record(current.pending);
    setUndo(null);
  }, [services]);

  useEffect(() => {
    const onHide = () => commitUndo();
    window.addEventListener("pagehide", onHide);
    return () => window.removeEventListener("pagehide", onHide);
  }, [commitUndo]);

  const apply = useCallback(
    async (input: HTMLElement, text: string) => {
      ownEdit.active = true;
      try {
        return (await replaceText(input, text, adapter.strategies)) !== null;
      } finally {
        ownEdit.active = false;
      }
    },
    [adapter],
  );

  const showUndo = useCallback(
    (next: Omit<Undo, "pending">, pending: Undo["pending"]) => {
      commitUndo();
      setUndo({ ...next, pending });
      undoTimer.current = window.setTimeout(commitUndo, UNDO_MS);
    },
    [commitUndo],
  );

  const transform = useCallback(
    async (action: "polish" | "compress", mode: PolishMode = "general") => {
      const input = box.input;
      if (!input || busy || !settings) return;
      const original = readText(input);
      if (!original.trim()) return;
      setMenuOpen(false);

      let next: string;
      let pending: Undo["pending"] = {};
      let label: string;

      if (action === "compress") {
        const result = compress(original);
        if (!result.changed) return flash("Nothing to trim: it's already tight");
        next = result.text;
        const [before = 0, after = 0] = await services.countTokens([original, next]);
        const saved = Math.max(0, before - after);
        pending = { tokensSaved: saved };
        label = `Saved ${saved.toLocaleString()} tokens`;
      } else if (settings.polishMode === "byok" && settings.byokApiKey) {
        setBusy(`Polishing with ${PROVIDER_NAMES[settings.byokProvider]}…`);
        const result = await services.polishRemote(original, mode);
        setBusy(null);
        if (!result.ok) return flash(result.error, "error");
        if (readText(input) !== original) return flash("The prompt changed while polishing. Try again.");
        next = result.text;
        pending = { polished: 1 };
        label = "Polished";
      } else {
        const result = polishLocal(original, mode);
        if (!result.changed) return flash("Already structured");
        next = result.text;
        pending = { polished: 1 };
        label = "Polished";
      }

      setBusy(action === "compress" ? "Trimming…" : "Polishing…");
      const ok = await apply(input, next);
      setBusy(null);
      if (!ok) {
        await apply(input, original);
        return flash("Couldn't update the prompt box on this page", "error");
      }
      showUndo({ original, applied: next, label }, pending);
    },
    [box.input, busy, settings, services, apply, flash, showUndo],
  );

  const runUndo = useCallback(async () => {
    const current = undoRef.current;
    if (!current || !box.input) return;
    clearTimeout(undoTimer.current);
    setUndo(null);
    await apply(box.input, current.original);
  }, [box.input, apply]);

  /* Alt+P polish, Alt+C compress, Ctrl/⌘+Z undo while the Undo badge shows. */
  const handlers = useRef({ transform, runUndo, box });
  handlers.current = { transform, runUndo, box };
  useEffect(() => {
    if (!enabled) return;
    const onKey = (e: KeyboardEvent) => {
      const { transform, runUndo, box } = handlers.current;
      if (!box.input) return;
      if (e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey && (e.code === "KeyP" || e.code === "KeyC")) {
        e.preventDefault();
        e.stopImmediatePropagation();
        transform(e.code === "KeyP" ? "polish" : "compress");
        return;
      }
      const current = undoRef.current;
      if (
        current &&
        e.code === "KeyZ" &&
        (e.ctrlKey || e.metaKey) &&
        !e.shiftKey &&
        !e.altKey &&
        readText(box.input) === current.applied
      ) {
        e.preventDefault();
        e.stopImmediatePropagation();
        runUndo();
      }
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [enabled]);

  if (!enabled || !box.input || !box.rect || box.rect.width === 0) return null;
  if (box.rect.bottom < 0 || box.rect.top > window.innerHeight) return null;

  // Above the composer's top-right corner, so it never covers the text or the site's own buttons.
  const above = box.rect.top >= PILL_HEIGHT + PILL_GAP * 2;
  const style = {
    top: above ? box.rect.top - PILL_HEIGHT - PILL_GAP : box.rect.bottom + PILL_GAP,
    right: Math.max(PILL_GAP, window.innerWidth - box.rect.right),
  };
  // The menu opens upward unless that would run off the top of the window and there's more room below.
  const roomBelow = window.innerHeight - (style.top + PILL_HEIGHT);
  const menuUp = style.top >= MENU_ROOM || style.top >= roomBelow;
  const undoKeys = IS_MAC ? "⌘Z" : "Ctrl+Z";
  const keep = (e: React.MouseEvent) => e.preventDefault(); // keep the caret in the prompt box

  const openMenu = () => {
    clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setMenuOpen(true), 120);
  };
  const closeMenu = () => {
    clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setMenuOpen(false), 250);
  };

  let body: React.ReactNode;
  if (busy) {
    body = (
      <span className="pp-chip pp-busy" role="status">
        <Spinner />
        {busy}
      </span>
    );
  } else if (undo) {
    body = (
      <span className="pp-group">
        <span className="pp-chip pp-done">
          <Check />
          {undo.label}
        </span>
        <button className="pp-chip pp-action" onMouseDown={keep} onClick={runUndo}>
          <UndoIcon />
          Undo ({undoKeys})
        </button>
      </span>
    );
  } else if (notice) {
    body = (
      <span className={`pp-chip pp-notice${notice.tone === "error" ? " pp-error" : ""}`} role="status">
        {notice.text}
      </span>
    );
  } else if (kind === "empty") {
    body = (
      <button
        className="pp-chip pp-idle"
        onMouseDown={keep}
        onClick={() => box.input?.focus()}
        aria-label="Prompt Polish: type a prompt, then press Alt+P to polish it"
        title="Prompt Polish: type a prompt, then Alt+P"
      >
        <Sparkles />
      </button>
    );
  } else {
    const isCompress = kind === "compress";
    body = (
      <span className="pp-group" onMouseEnter={openMenu} onMouseLeave={closeMenu}>
        <button
          className="pp-chip pp-action pp-main"
          onMouseDown={keep}
          onClick={() => transform(isCompress ? "compress" : "polish")}
          title={isCompress ? "Trim filler from this prompt (Alt+C)" : "Polish this prompt (Alt+P)"}
        >
          {isCompress ? <Scissors /> : <Sparkles />}
          {isCompress ? (percent ? `Save ~${percent}% tokens` : "Compress") : "Polish"}
        </button>
        <button
          className="pp-chip pp-action pp-caret"
          onMouseDown={keep}
          onClick={() => setMenuOpen((o) => !o)}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          aria-label="More options"
        >
          <Chevron />
        </button>
        {menuOpen && (
          <div className="pp-menu" role="menu" onMouseEnter={openMenu} onMouseLeave={closeMenu}>
            <p className="pp-menu-label">
              Polish as{settings?.polishMode === "byok" && settings.byokApiKey ? ` · ${PROVIDER_NAMES[settings.byokProvider]}` : ""}
            </p>
            {POLISH_MODES.map((m) => (
              <button key={m.id} role="menuitem" className="pp-item" onMouseDown={keep} onClick={() => transform("polish", m.id)}>
                <span className="pp-item-title">{m.label}</span>
                <span className="pp-item-hint">{m.hint}</span>
              </button>
            ))}
            <hr className="pp-rule" />
            <button role="menuitem" className="pp-item" onMouseDown={keep} onClick={() => transform("compress")}>
              <span className="pp-item-title">
                Compress{percent ? ` · save ~${percent}%` : ""} <kbd>Alt+C</kbd>
              </span>
              <span className="pp-item-hint">Trim filler, keep code, links and numbers</span>
            </button>
          </div>
        )}
      </span>
    );
  }

  return (
    <div className="pp-root" data-theme={box.dark ? "dark" : "light"} data-menu={menuUp ? "up" : "down"} style={style}>
      {body}
    </div>
  );
}

/* Icons: 16px, stroked, currentColor. */
const svg = { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

function Sparkles() {
  return (
    <svg {...svg}>
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
    </svg>
  );
}
function Scissors() {
  return (
    <svg {...svg}>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12" />
    </svg>
  );
}
function UndoIcon() {
  return (
    <svg {...svg}>
      <path d="M9 14L4 9l5-5" />
      <path d="M4 9h10.5a5.5 5.5 0 010 11H11" />
    </svg>
  );
}
function Chevron() {
  return (
    <svg {...svg}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}
function Check() {
  return (
    <svg {...svg}>
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}
function Spinner() {
  return (
    <svg {...svg} className="pp-spin">
      <path d="M21 12a9 9 0 11-6.2-8.6" />
    </svg>
  );
}
