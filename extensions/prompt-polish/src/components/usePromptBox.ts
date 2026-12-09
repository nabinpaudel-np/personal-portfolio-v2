import { useCallback, useEffect, useRef, useState } from "react";
import { findAnchor, findInput, type SiteAdapter } from "../adapters";
import { isDarkBehind, readText } from "../adapters/dom";

export type PromptBox = {
  input: HTMLElement | null;
  text: string;
  /** The rounded box around the prompt, in viewport coordinates. */
  rect: DOMRect | null;
  dark: boolean;
  /** The user pasted more than 500 characters into this prompt (reset when the box is emptied). */
  pastedLarge: boolean;
};

/** Set while the extension itself is editing the box, so its own paste doesn't count as the user's. */
export const ownEdit = { active: false };

/**
 * Tracks the site's prompt box: which element it is (chat sites swap it out when you open another chat),
 * its text, where it is on screen and whether the page is dark.
 */
export function usePromptBox(adapter: SiteAdapter, enabled: boolean): PromptBox {
  const [box, setBox] = useState<PromptBox>({ input: null, text: "", rect: null, dark: false, pastedLarge: false });
  const inputRef = useRef<HTMLElement | null>(null);
  const anchorRef = useRef<HTMLElement | null>(null);
  const pastedRef = useRef(false);
  const pending = useRef(0);

  // Coalesce bursts (typing, scrolling) into one read. A timer rather than requestAnimationFrame, which
  // doesn't run in a tab that isn't visible.
  const measure = useCallback((full = false) => {
    clearTimeout(pending.current);
    pending.current = window.setTimeout(() => {
      const input = inputRef.current;
      if (!input || !input.isConnected) {
        setBox((b) => (b.input ? { input: null, text: "", rect: null, dark: b.dark, pastedLarge: false } : b));
        return;
      }
      if (full || !anchorRef.current?.isConnected) anchorRef.current = findAnchor(adapter, input);
      const text = readText(input);
      if (!text.trim()) pastedRef.current = false;
      const rect = anchorRef.current.getBoundingClientRect();
      setBox((b) => {
        const dark = full ? isDarkBehind(anchorRef.current!) : b.dark;
        const same =
          b.input === input &&
          b.text === text &&
          b.dark === dark &&
          b.pastedLarge === pastedRef.current &&
          b.rect?.top === rect.top &&
          b.rect?.right === rect.right &&
          b.rect?.bottom === rect.bottom;
        return same ? b : { input, text, rect, dark, pastedLarge: pastedRef.current };
      });
    }, 0);
  }, [adapter]);

  useEffect(() => {
    if (!enabled) {
      inputRef.current = null;
      setBox({ input: null, text: "", rect: null, dark: false, pastedLarge: false });
      return;
    }

    let detach = () => {};
    const attach = (input: HTMLElement) => {
      const onInput = () => measure();
      const onPaste = (e: ClipboardEvent) => {
        if (ownEdit.active) return;
        if ((e.clipboardData?.getData("text/plain").length ?? 0) > 500) pastedRef.current = true;
        setTimeout(() => measure(), 0);
      };
      input.addEventListener("input", onInput);
      input.addEventListener("paste", onPaste);
      input.addEventListener("focus", onInput);
      return () => {
        input.removeEventListener("input", onInput);
        input.removeEventListener("paste", onPaste);
        input.removeEventListener("focus", onInput);
      };
    };

    /** Find the prompt box again; chat sites replace it when you start a new chat or switch threads. */
    const scan = () => {
      const next = findInput(adapter);
      if (next !== inputRef.current) {
        detach();
        inputRef.current = next;
        anchorRef.current = null;
        pastedRef.current = false;
        detach = next ? attach(next) : () => {};
      }
      measure(true);
    };

    let debounce = 0;
    const observer = new MutationObserver(() => {
      clearTimeout(debounce);
      debounce = window.setTimeout(scan, 200);
    });
    observer.observe(document.body, { childList: true, subtree: true });

    const resize = new ResizeObserver(() => measure());
    let observed: HTMLElement | null = null;
    // Sites also change the text without events (clearing the box after you send), so check now and then.
    const poll = window.setInterval(() => {
      if (anchorRef.current !== observed) {
        if (observed) resize.unobserve(observed);
        observed = anchorRef.current;
        if (observed) resize.observe(observed);
      }
      measure(true);
    }, 700);

    const onScroll = () => measure();
    window.addEventListener("scroll", onScroll, { capture: true, passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    const scheme = matchMedia("(prefers-color-scheme: dark)");
    const onScheme = () => measure(true);
    scheme.addEventListener("change", onScheme);

    scan();
    return () => {
      detach();
      observer.disconnect();
      resize.disconnect();
      clearTimeout(debounce);
      clearInterval(poll);
      clearTimeout(pending.current);
      window.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", onScroll);
      scheme.removeEventListener("change", onScheme);
    };
  }, [adapter, enabled, measure]);

  return box;
}
