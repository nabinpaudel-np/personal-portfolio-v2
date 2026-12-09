"use client";

import { type MouseEvent, useEffect, useSyncExternalStore } from "react";
import { Moon01, Sun } from "@untitledui/icons";
import { DARK_CLASS as DARK, THEME_KEY } from "@/lib/theme";
import { cx } from "@/utils/cx";

/**
 * Light / dark switch for the header. Dark is the default; a choice is remembered in
 * localStorage and applied before first paint by THEME_SCRIPT (lib/theme.ts, inlined in
 * app/layout.tsx), so a returning light-mode visitor never sees a dark flash.
 * The theme is the `dark-mode` class on <html>; this just reads and flips it.
 *
 * Motion: the new theme spreads from where the button was pressed as a growing circle
 * (a view transition whose new snapshot is clipped; CSS in styles/globals.css → "Theme switch").
 *   - Shape: the circle's radius eases out on a sine, so the revealed *area* grows on a gentle
 *     ease-in-out — it leaves the button at once (no pause, no pop) and settles into the far corner.
 *   - Fade: the new theme starts as a tint and reaches full strength by mid-reveal, so dark → light
 *     brightens instead of flashing a hard disc of white.
 *   - Element transitions are paused meanwhile, so nothing fades on its own schedule; the browser
 *     chrome colour (theme-color) follows once the reveal lands.
 * No View Transitions support, or reduced motion → instant switch.
 */

const REVEAL_MS = 750;
/** easeOutSine on the radius = sine ease-in-out on the area. */
const REVEAL_EASE = "cubic-bezier(0.61, 1, 0.88, 1)";
/** The new theme's opacity as the circle starts; full by FADE_END of the reveal. */
const FADE_FROM = 0.35;
const FADE_END = 0.55;
const SWITCHING = "data-theme-switching";
let current: ViewTransition | null = null;

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}
const isDarkNow = () => document.documentElement.classList.contains(DARK);

/** Keeps the browser chrome colour (mobile address bar, Safari tab bar) on the page colour. */
function syncThemeColor() {
  const page = getComputedStyle(document.documentElement).getPropertyValue("--color-bg-primary").trim();
  if (page) document.querySelector('meta[name="theme-color"]')?.setAttribute("content", page);
}

function apply(dark: boolean) {
  document.documentElement.classList.toggle(DARK, dark);
  try {
    localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  } catch {}
}

export default function ThemeToggle({ className }: { className?: string }) {
  // Server snapshot = the default (dark); the real value takes over right after hydration.
  const isDark = useSyncExternalStore(subscribe, isDarkNow, () => true);

  useEffect(syncThemeColor, []);

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const next = !isDarkNow();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) {
      apply(next);
      syncThemeColor();
      return;
    }

    // Origin: the pointer, or the button's centre for a keyboard press (detail 0).
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.detail > 0 ? e.clientX : box.left + box.width / 2;
    const y = e.detail > 0 ? e.clientY : box.top + box.height / 2;
    // Radius that reaches the farthest viewport corner.
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const root = document.documentElement;
    // Set inside the update so the whole page restyles once (transitions off + new colours),
    // after the old snapshot is taken. Transitions read the after-change style, so none start.
    const transition = document.startViewTransition(() => {
      root.setAttribute(SWITCHING, "");
      apply(next);
    });
    current = transition;

    transition.ready
      .then(() => {
        const pseudoElement = "::view-transition-new(root)";
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { pseudoElement, duration: REVEAL_MS, easing: REVEAL_EASE },
        );
        root.animate(
          { opacity: [FADE_FROM, 1] },
          { pseudoElement, duration: REVEAL_MS * FADE_END, easing: "ease-out" },
        );
      })
      // A second click mid-reveal skips this one; that rejects `ready`, which is fine.
      .catch(() => {});

    const done = () => {
      syncThemeColor();
      if (current === transition) root.removeAttribute(SWITCHING);
    };
    transition.finished.then(done, done);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className={cx(
        "flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-fg-secondary outline-brand transition-colors duration-150 hover:bg-primary_hover hover:text-fg-secondary_hover focus-visible:outline-2 focus-visible:outline-offset-2",
        className,
      )}
    >
      {isDark ? <Sun aria-hidden className="size-5" /> : <Moon01 aria-hidden className="size-5" />}
    </button>
  );
}
