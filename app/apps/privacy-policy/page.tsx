import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Container from "@/components/layout/Container";
import { LINKEDIN_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How my free tools handle your data: the Handoff Color Picker, Character Counter and Prompt Polish Chrome extensions and the web tools on this site. Short version: they don't collect it.",
};

/**
 * Privacy policy for the free tools: the Chrome extensions in extensions/ and the web tools in public/apps/.
 * The Chrome Web Store listings link here. When a tool starts handling data differently, update the
 * matching section and UPDATED before that version ships.
 */
const UPDATED = { iso: "2026-12-10", label: "December 10, 2026" };

const SUMMARY = [
  { dt: "Personal data collected", dd: "None" },
  { dt: "Sold or shared", dd: "Never" },
  { dt: "Analytics, ads, tracking", dd: "None" },
  { dt: "Where your data stays", dd: "On your device, unless you add your own AI key" },
];

const SECTIONS = [
  { id: "scope", title: "What this covers" },
  { id: "handoff-color-picker", title: "Handoff Color Picker" },
  { id: "character-counter", title: "Character Counter" },
  { id: "prompt-polish", title: "Prompt Polish & Token Saver" },
  { id: "web-tools", title: "Web tools on this site" },
  { id: "what-i-never-do", title: "What I never do" },
  { id: "changes", title: "Changes to this policy" },
  { id: "contact", title: "Contact" },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

const linkClass =
  "not-prose font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 outline-brand hover:decoration-fg-primary focus-visible:outline-2 focus-visible:outline-offset-2";

function Section({ id, children }: { id: SectionId; children: ReactNode }) {
  const title = SECTIONS.find((s) => s.id === id)!.title;
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="not-prose mt-14 mb-5 scroll-mt-24 text-h3 text-balance text-primary">
        {title}
      </h2>
      {children}
    </section>
  );
}

/** A permission from the extension's manifest and what it's used for. */
function Permissions({ items }: { items: { name: string; why: string }[] }) {
  return (
    <>
      <h3 className="not-prose mt-10 mb-3 text-h4 text-primary">Permissions it asks for</h3>
      <dl className="not-prose border-b border-secondary">
        {items.map((p) => (
          <div key={p.name} className="grid gap-1 border-t border-secondary py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <dt className="font-mono text-meta text-primary">{p.name}</dt>
            <dd className="text-body text-pretty text-tertiary">{p.why}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <main className="w-full bg-primary">
      <section className="pt-10 pb-12 md:pt-16 md:pb-16">
        <Container>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-meta text-quaternary">
                Last updated <time dateTime={UPDATED.iso}>{UPDATED.label}</time>
              </p>
              <h1 className="mt-6 text-hero text-balance text-primary">
                Privacy <span className="text-accent">policy</span>
              </h1>
            </div>
            <p className="max-w-[65ch] text-body-lg text-pretty text-tertiary lg:col-span-5">
              My free tools work on your device and don’t collect your data. This page explains what each one touches,
              and why.
            </p>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-primary pt-5 md:mt-16 md:grid-cols-4">
            {SUMMARY.map((f) => (
              <div key={f.dt}>
                <dt className="font-mono text-meta text-quaternary">{f.dt}</dt>
                <dd className="mt-2 text-body text-primary">{f.dd}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <article className="pb-16 md:pb-24">
        <Container className="lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-6">
          <nav aria-label="On this page" className="hidden lg:sticky lg:top-24 lg:col-span-3 lg:block">
            <p className="font-mono text-meta text-quaternary">On this page</p>
            <ol className="mt-4 space-y-3">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="text-ui text-tertiary outline-brand transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="prose max-w-3xl min-w-0 md:prose-lg lg:col-span-7 lg:col-start-5 [&>section:first-child>h2]:mt-0">
            <Section id="scope">
              <p>This policy covers the free tools I build and publish:</p>
              <ul>
                <li>
                  the <strong>Handoff Color Picker</strong>, <strong>Character Counter</strong> and{" "}
                  <strong>Prompt Polish &amp; Token Saver</strong> extensions for Google Chrome
                </li>
                <li>
                  the web tools at{" "}
                  <Link href="/apps" className={linkClass}>
                    paudelnabin.com.np/apps
                  </Link>
                  : the QR code generator, the character counter and the calculator
                </li>
              </ul>
              <p>
                I’m Nabin Paudel, and I make and maintain these tools myself. None of them have accounts, analytics,
                advertising or tracking, and none of them send what you do with them to me. The one tool that can send
                anything to anyone else is Prompt Polish, and only if you add your own AI provider’s API key; its section
                explains exactly what goes where. The sections below go through each tool: what it touches on your
                device, and why.
              </p>
            </Section>

            <Section id="handoff-color-picker">
              <p>
                The extension only runs on a tab when you start it, by clicking its toolbar button or pressing its
                keyboard shortcut. It doesn’t run in the background on the pages you visit, and it doesn’t read a
                page’s text or code.
              </p>
              <ul>
                <li>
                  <strong>A screenshot of the visible part of the tab.</strong> When you start picking, the extension
                  captures what’s on screen in that tab, so the loupe can read the exact color of each pixel. The
                  screenshot stays in memory on that tab while you pick and is thrown away as soon as you pick a color
                  or cancel. It is never saved or sent anywhere.
                </li>
                <li>
                  <strong>Your recent colors.</strong> The last 24 colors you picked are saved in Chrome’s local
                  extension storage on your computer, so the popup can show them again. They aren’t synced or
                  uploaded. Clear them with the Clear button in the popup, or by removing the extension.
                </li>
                <li>
                  <strong>Your clipboard.</strong> When you pick a color, or click a format in the popup, that color
                  code is copied to your clipboard. The extension never reads your clipboard.
                </li>
              </ul>
              <Permissions
                items={[
                  {
                    name: "activeTab",
                    why: "Lets the extension work on the current tab only, and only after you click its button or press its shortcut. This is what allows the screenshot of the visible part of the tab.",
                  },
                  { name: "scripting", why: "Shows the loupe and the color readout on the current tab after you start picking." },
                  { name: "storage", why: "Keeps your recent colors on your computer." },
                ]}
              />
            </Section>

            <Section id="character-counter">
              <p>
                Like the color picker, it only runs on a tab when you start it: with its toolbar button, its keyboard
                shortcut, or “Count characters and words” in the right-click menu.
              </p>
              <ul>
                <li>
                  <strong>The text you point at or select.</strong> To count it, the extension reads the text of the
                  element under your cursor, or the text you selected, and counts it right there on the page. The text
                  isn’t saved or sent anywhere, and nothing is kept after you turn counting off or leave the page.
                </li>
                <li>
                  <strong>Your clipboard.</strong> Counts or text are copied only when you click “Copy counts” or “Copy
                  text”. The extension never reads your clipboard.
                </li>
              </ul>
              <Permissions
                items={[
                  {
                    name: "activeTab",
                    why: "Lets the extension work on the current tab only, and only after you start it from its button, shortcut or right-click menu.",
                  },
                  { name: "scripting", why: "Shows the outline and the counts card on the page, and reads the text you asked it to count." },
                  { name: "contextMenus", why: "Adds “Count characters and words” to the right-click menu when you select text." },
                ]}
              />
            </Section>

            <Section id="prompt-polish">
              <p>
                Prompt Polish runs only on five AI chat sites: chatgpt.com, claude.ai, gemini.google.com,
                www.perplexity.ai and chat.deepseek.com. You can turn it off for any of them in its popup. It doesn’t run
                on any other site.
              </p>
              <ul>
                <li>
                  <strong>The prompt you’re writing.</strong> The extension reads the text in the site’s prompt box,
                  so it can offer Polish or Compress and estimate how many tokens Compress would save. When you click
                  one of them, it replaces the text in that box with the new version. It doesn’t read your
                  conversations or the AI’s answers. With the built-in local templates, the default, all of this
                  happens in your browser: your prompt isn’t saved, and it isn’t sent anywhere.
                </li>
                <li>
                  <strong>Your own API key, if you add one.</strong> This is optional and off until you turn it on. If
                  you save a Gemini, OpenAI or Anthropic API key in the popup, the key is kept in Chrome’s local
                  extension storage on your computer. It isn’t synced, and it’s never sent to me. From then on, when
                  you click Polish, the prompt in the box, along with instructions on how to rewrite it, goes from your
                  browser straight to the provider you chose, signed with your key, and the rewritten prompt comes back
                  into the box. There is no server of mine in between, so I never see your key or your prompts. That
                  provider handles the request under your account and its own privacy policy (
                  <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Google
                  </a>
                  ,{" "}
                  <a href="https://openai.com/policies/privacy-policy/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                    OpenAI
                  </a>
                  ,{" "}
                  <a href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Anthropic
                  </a>
                  ). Compress always runs in your browser, key or no key. Click Remove key in the popup to delete the
                  key and switch back to local templates.
                </li>
                <li>
                  <strong>Your settings and savings stats.</strong> Which sites it runs on, the polish engine you
                  chose, and two running totals, tokens saved and prompts polished, are kept in Chrome’s local
                  extension storage so the popup can show them. The stats are numbers only: none of your prompt text
                  is kept. Removing the extension deletes all of it.
                </li>
                <li>
                  <strong>Your clipboard.</strong> The extension never reads or writes your clipboard.
                </li>
              </ul>
              <Permissions
                items={[
                  {
                    name: "Site access",
                    why: "Access to the five chat sites listed above, so it can show its button by the prompt box and replace the prompt when you click it.",
                  },
                  { name: "storage", why: "Keeps your settings, your stats and, if you add one, your API key, on your computer." },
                  {
                    name: "Optional API access",
                    why: "Access to one AI provider’s API (generativelanguage.googleapis.com, api.openai.com or api.anthropic.com), asked for only when you save a key for that provider, and given up when you remove the key.",
                  },
                ]}
              />
            </Section>

            <Section id="web-tools">
              <p>
                The QR code generator, character counter and calculator run entirely in your browser. What you type
                into them isn’t sent to me or stored on a server.
              </p>
              <ul>
                <li>
                  <strong>Character counter.</strong> Saves the text you type in your browser’s local storage, so it’s
                  still there when you come back. It never leaves your device. Delete the text, or clear this site’s
                  data in your browser, to remove it.
                </li>
                <li>
                  <strong>QR code generator.</strong> Your QR code is made in your browser. For that, the page loads two
                  open-source libraries (qrcode and jsPDF) from the public jsDelivr and cdnjs networks. Like any web
                  request, those services see your IP address and browser details when they send the files. They
                  don’t receive the text or link you turn into a QR code.
                </li>
                <li>
                  <strong>Light or dark mode.</strong> If you switch themes, your choice is saved in your browser’s
                  local storage.
                </li>
              </ul>
              <p>
                The site itself doesn’t use cookies, analytics or ads. Like every website, its hosting provider
                processes basic request information, such as your IP address and browser type, to deliver pages and
                keep the service secure.
              </p>
            </Section>

            <Section id="what-i-never-do">
              <ul>
                <li>Sell or transfer anything from these tools to anyone, for any purpose.</li>
                <li>Use it for anything other than what the tool does for you.</li>
                <li>Use it to decide creditworthiness or for lending.</li>
                <li>
                  Run code from outside the extensions: everything they run ships inside them. (Prompt Polish’s
                  optional AI provider sends back text, never code.)
                </li>
              </ul>
              <p>
                The use of information received from Chrome by these extensions adheres to the{" "}
                <a
                  href="https://developer.chrome.com/docs/webstore/program-policies"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Chrome Web Store User Data Policy
                </a>
                , including the Limited Use requirements.
              </p>
              <p>
                The tools aren’t aimed at children, and they don’t collect personal information from anyone, children
                included.
              </p>
            </Section>

            <Section id="changes">
              <p>
                The extensions are in their first version, and I’ll keep improving them. If an update ever needs to
                handle your data differently, I’ll update this page, and the date at the top, before that update is
                published. The store listing will say so too.
              </p>
            </Section>

            <Section id="contact">
              <p>
                Questions about privacy, or about any of the tools? Send me a message on{" "}
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  LinkedIn
                </a>
                .
              </p>
            </Section>
          </div>
        </Container>
      </article>
    </main>
  );
}
