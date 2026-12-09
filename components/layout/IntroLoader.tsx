import type { CSSProperties } from "react";
import Container from "@/components/layout/Container";

/**
 * Homepage intro: a project checklist that ticks itself off, then "Live." and the
 * panel slides away. Pure CSS timeline (styles/globals.css → "Homepage intro").
 *
 * Shown only when the inline script below sets html[data-intro]:
 *   - the visitor landed on "/" (not on client-side navigation to it),
 *   - first time this browser session,
 *   - motion allowed and JS on (otherwise it never shows, so it can't trap anyone).
 * Any click, tap, key or scroll skips it. The page renders underneath the whole
 * time, so this is a curtain, not a real loader — it doesn't hold content back.
 */

const STEPS = [
  "Gathering requirements",
  "Writing the SRS",
  "Revising the PRD",
  "Creating Jira tickets",
  "Assigning tasks",
  "Testing in dev",
];

// Timeline (ms). Rows tick off every STEP; "Live." lands after the last one,
// holds briefly, then the panel slides up. Total ≈ 2.6s.
const START = 150;
const STEP = 220;
const HOLD = 450;
const EXIT = 700;
const LIVE_AT = START + STEPS.length * STEP;
const EXIT_AT = LIVE_AT + HOLD;
const TOTAL = EXIT_AT + EXIT;

const timeline = {
  "--intro-start": `${START}ms`,
  "--intro-step": `${STEP}ms`,
  "--intro-run": `${STEPS.length * STEP}ms`,
  "--intro-live": `${LIVE_AT}ms`,
  "--intro-exit-at": `${EXIT_AT}ms`,
  "--intro-exit": `${EXIT}ms`,
} as CSSProperties;

// Static string (only numbers interpolated) — runs during HTML parsing, before
// first paint, so there's no flash of the page or of the panel.
const SCRIPT = `(function(){var d=document.documentElement,k="intro-seen";try{if(location.pathname!=="/"||sessionStorage.getItem(k)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;sessionStorage.setItem(k,"1")}catch(e){return}d.setAttribute("data-intro","");var ev=["pointerdown","keydown","wheel"],t=setTimeout(end,${TOTAL + 80});function end(){clearTimeout(t);d.removeAttribute("data-intro");ev.forEach(function(e){removeEventListener(e,end)})}ev.forEach(function(e){addEventListener(e,end,{passive:true})})})()`;

export default function IntroLoader() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
      <div aria-hidden="true" className="intro fixed inset-0 z-[100] flex-col bg-primary text-primary" style={timeline}>
        <Container className="flex flex-1 flex-col py-5 md:py-8">
          <div className="flex items-baseline justify-between font-mono text-meta text-quaternary">
            <span>Nabin Paudel — Sprint 01</span>
            <span className="intro-pct text-primary" />
          </div>

          <ol className="mt-auto">
            {STEPS.map((step, i) => (
              <li
                key={step}
                style={{ "--i": i } as CSSProperties}
                className="intro-row grid grid-cols-[2.5rem_1fr_auto] items-baseline border-t border-secondary py-2.5 md:grid-cols-[5rem_1fr_auto] md:py-3"
              >
                <span className="font-mono text-meta text-quaternary">0{i + 1}</span>
                <span className="intro-task font-display text-h3">{step}</span>
                <span className="intro-done font-mono text-meta text-accent">Done</span>
              </li>
            ))}
          </ol>

          <div className="intro-live-row grid grid-cols-[2.5rem_1fr] items-start border-t border-secondary pt-3 md:grid-cols-[5rem_1fr]">
            <span className="pt-3 font-mono text-meta text-quaternary md:pt-4">0{STEPS.length + 1}</span>
            <span className="block overflow-clip">
              <span className="intro-live block font-display text-hero text-accent">
                LIVE.
              </span>
            </span>
          </div>

          <div className="mt-5 h-px bg-tertiary md:mt-8">
            <div className="intro-bar h-full origin-left bg-accent" />
          </div>
        </Container>
      </div>
    </>
  );
}
