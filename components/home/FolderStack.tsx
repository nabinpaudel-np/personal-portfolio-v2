"use client";

import { type CSSProperties, type PointerEvent, useEffect, useId, useRef, useState } from "react";
import { Plus } from "@untitledui/icons";
import { CAPABILITIES } from "@/lib/profile";
import { cx } from "@/utils/cx";

/**
 * Capabilities as a stack of file folders, dark to light. Each folder's tab sits on
 * the folder above it. One folder open at a time:
 *   - mouse: resting on a folder lifts and opens it; leaving the stack closes it,
 *   - touch / keyboard: tap or Enter toggles it.
 * Shapes and motion live in styles/globals.css → "Folder stack".
 */

const HOVER_INTENT_MS = 120; // ignore folders the pointer only passes over
const LEAVE_MS = 250; // grace period before closing when the pointer leaves the stack

// Dark → bright: surface, raised surface, deep aqua, aqua. Text colours keep WCAG AA on each.
const COLORS = [
  { folder: "[--folder:var(--color-bg-secondary)]", text: "text-primary", muted: "text-tertiary" },
  { folder: "[--folder:var(--color-bg-tertiary)]", text: "text-primary", muted: "text-tertiary" },
  { folder: "[--folder:var(--color-accent-muted)]", text: "text-primary", muted: "text-primary" },
  { folder: "[--folder:var(--color-accent)]", text: "text-on-accent", muted: "text-on-accent/75" },
];

export default function FolderStack() {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();
  const pending = useRef<number | null>(null);
  const intentTimer = useRef<number | undefined>(undefined);
  const leaveTimer = useRef<number | undefined>(undefined);
  const lastPointer = useRef<string | null>(null);

  useEffect(
    () => () => {
      clearTimeout(intentTimer.current);
      clearTimeout(leaveTimer.current);
    },
    [],
  );

  // pointermove (not pointerenter) so only real mouse movement opens a folder — not
  // the stack shifting under a still cursor while another folder animates closed.
  const hover = (i: number) => (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(leaveTimer.current);
    if (pending.current === i) return;
    pending.current = i;
    clearTimeout(intentTimer.current);
    intentTimer.current = window.setTimeout(() => setOpen(i), HOVER_INTENT_MS);
  };

  const leave = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(intentTimer.current);
    pending.current = null;
    leaveTimer.current = window.setTimeout(() => setOpen(null), LEAVE_MS);
  };

  // A mouse click only ever opens (hover already did, so toggling would shut it);
  // touch and keyboard toggle.
  const activate = (i: number) => () => {
    const viaMouse = lastPointer.current === "mouse";
    lastPointer.current = null;
    clearTimeout(intentTimer.current);
    setOpen((cur) => (viaMouse ? i : cur === i ? null : i));
  };

  return (
    <ol className="folders" onPointerLeave={leave}>
      {CAPABILITIES.map((c, i) => {
        const isOpen = open === i;
        const color = COLORS[i % COLORS.length];
        const last = i === CAPABILITIES.length - 1;

        return (
          <li
            key={c.title}
            data-open={isOpen || undefined}
            style={{ "--x": i } as CSSProperties}
            className={cx("folder", color.folder, color.text, i > 0 && "-mt-10 md:-mt-12")}
            onPointerMove={hover(i)}
            onPointerDown={(e) => (lastPointer.current = e.pointerType)}
          >
            {/* Tab: a mouse target that repeats the title, so it's hidden from assistive tech. */}
            <div
              aria-hidden
              onClick={activate(i)}
              className="folder-tab relative -mb-px ml-[calc(12px+var(--x)*14%)] flex h-10 w-fit cursor-pointer items-center gap-3 rounded-t-xl bg-(--folder) px-4 select-none md:ml-[calc(16px+var(--x)*24%)] md:h-12 md:px-5"
            >
              <span className={cx("font-mono text-meta", color.muted)}>0{i + 1}</span>
              <span className="text-ui">{c.tab}</span>
            </div>

            {/* One background for the whole folder body — separate pieces leave hairline seams. */}
            <div className="folder-band bg-(--folder)">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${id}-${i}`}
                  onClick={activate(i)}
                  className="flex w-full cursor-pointer items-start justify-between gap-6 px-5 pt-5 text-left outline-current focus-visible:outline-2 focus-visible:-outline-offset-4 md:px-8 md:pt-7"
                >
                  <span className="font-display text-h3 text-balance">{c.title}</span>
                  <Plus aria-hidden className="folder-icon mt-0.5 size-6 shrink-0 md:mt-1 md:size-7" />
                </button>
              </h3>

              <div id={`${id}-${i}`} role="region" aria-label={c.title} className="folder-body">
                <div>
                  <div className="px-5 pt-4 pb-1 md:grid md:grid-cols-12 md:gap-6 md:px-8 md:pt-5">
                    <p className="text-body-lg text-pretty md:col-span-7">{c.body}</p>
                    <p className={cx("mt-4 text-body md:col-span-4 md:col-start-9 md:mt-1.5", color.muted)}>
                      {c.tags.join(" · ")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom strip — the next folder's tab sits here. Clicking it toggles too. */}
              <div
                aria-hidden
                onClick={activate(i)}
                className={cx("folder-foot cursor-pointer", last ? "h-6 md:h-8" : "h-16 md:h-20")}
              />
            </div>
          </li>
        );
      })}
    </ol>
  );
}
