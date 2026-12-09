import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, MessageChatCircle, ShieldTick } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import Container from "@/components/layout/Container";
import { EXTENSIONS, LINKEDIN_URL } from "@/lib/site";

const EXTENSION = EXTENSIONS.find((e) => e.slug === "prompt-polish")!;
const PRIVACY_HREF = "/apps/privacy-policy#prompt-polish";

export const metadata: Metadata = {
  title: "Prompt Polish & Token Saver for Chrome",
  description:
    "A free Chrome extension for ChatGPT, Claude, Gemini, Perplexity and DeepSeek: turn rough prompts into clear, structured ones and trim filler from long ones. Runs in your browser.",
};

/**
 * Prompt Polish & Token Saver's page (source in extensions/prompt-polish). Images come from
 * `npm run images` in extensions/prompt-polish, which renders the real pill and popup into
 * public/extensions/prompt-polish/. The before-and-after examples are the extension's actual output
 * (src/engines/); re-run them if the templates or the compressor change. Set `storeUrl` in EXTENSIONS
 * (lib/site.ts) and "Coming soon" turns into an "Add to Chrome" button.
 */

const FACTS = [
  { dt: "Version", dd: "1.0, the first release" },
  { dt: "Works in", dd: "Google Chrome 111+" },
  { dt: "Shortcuts", dd: "Alt+P polish · Alt+C compress" },
  { dt: "Data collected", dd: "None" },
];

const STEPS: { title: string; body: ReactNode }[] = [
  {
    title: "Type",
    body: "Start writing in ChatGPT, Claude, Gemini, Perplexity or DeepSeek. A small pill appears above the prompt box.",
  },
  {
    title: "Polish or compress",
    body: (
      <>
        Short prompt? Press <Kbd>Alt</Kbd>+<Kbd>P</Kbd> to polish it, or pick a style from the pill’s menu. Long one?{" "}
        <Kbd>Alt</Kbd>+<Kbd>C</Kbd> trims the filler, and the pill tells you roughly how many tokens that saves.
      </>
    ),
  },
  {
    title: "Send, or undo",
    body: (
      <>
        Fill in anything in [brackets] and send. Not what you wanted? Undo within five seconds (<Kbd>⌘</Kbd>+<Kbd>Z</Kbd>{" "}
        or <Kbd>Ctrl</Kbd>+<Kbd>Z</Kbd>) brings back exactly what you wrote.
      </>
    ),
  },
];

/* The extension's actual output for these inputs. */
const POLISH_BEFORE = "write cold email for my saas";
const POLISH_AFTER = `Act as an expert B2B SaaS copywriter.

Task: Write a cold outreach email for my SaaS product.

Requirements:
- Keep it under 120 words with a compelling, low-friction subject line.
- Focus on a clear pain point, specific value proposition, and a single soft call-to-action.
- Avoid generic buzzwords and fluff.

Context / Details to incorporate:
[Add your product name, target audience, and key benefit here]`;

const COMPRESS_BEFORE = `Hi there! I hope you're doing well. So basically, I was wondering if you could please help me write a short summary of the meeting notes below for my manager. It's important to note that the summary should be really, really short, and due to the fact that she is busy, please keep it under 100 words. In order to make it useful, list each and every decision and who owns it.

\`\`\`
Q3 launch sync, Oct 14
- Ship date moved to Nov 3 (Priya)
- Pricing page copy: final by Oct 20 (Sam)
\`\`\`

Thanks so much in advance, any help would be greatly appreciated!`;
const COMPRESS_AFTER = `Help me write a short summary of the meeting notes below for my manager. The summary should be short, and because she is busy, please keep it under 100 words. To make it useful, list every decision and who owns it.

\`\`\`
Q3 launch sync, Oct 14
- Ship date moved to Nov 3 (Priya)
- Pricing page copy: final by Oct 20 (Sam)
\`\`\``;

const FEATURES_LIST = [
  "Four polish styles: General, Coding / Debug, Step-by-Step Reasoning, and Concise & Direct",
  "For students: research, essay and assignment prompts become briefs with slots for the level, length and citation style, and the AI asks for any you leave blank",
  "Briefs for research, essays, posters, logos and images, emails, code and analysis, picked from what you typed",
  "Compress never changes code blocks, links, numbers, quoted text or {variables}",
  "Your impact in the popup: tokens saved and prompts polished, all time and this week",
  "A switch for each of the five sites",
  "Follows each site’s light or dark theme",
  "Optional: polish with your own Gemini, OpenAI or Anthropic API key for an AI rewrite",
];

const linkClass =
  "font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 outline-brand hover:decoration-fg-primary focus-visible:outline-2 focus-visible:outline-offset-2";

function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded-md border border-secondary bg-primary px-1.5 py-0.5 font-mono text-meta text-primary">
      {children}
    </kbd>
  );
}

/** One prompt before and after, as the extension leaves it in the prompt box. */
function Example({ title, keys, before, after, note }: { title: string; keys: ReactNode; before: string; after: string; note: string }) {
  return (
    <article className="flex flex-col rounded-3xl border border-secondary bg-secondary p-6 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="text-h3 text-primary">{title}</h3>
        <p className="text-ui text-tertiary">{keys}</p>
      </div>
      <p className="mt-6 font-mono text-meta text-quaternary">Before</p>
      <p className="mt-2 text-body whitespace-pre-line text-pretty text-tertiary">{before}</p>
      <p className="mt-6 font-mono text-meta text-quaternary">After</p>
      <p className="mt-2 rounded-xl border border-secondary bg-primary p-4 text-body whitespace-pre-line text-pretty text-primary">
        {after}
      </p>
      <p className="mt-auto pt-6 font-mono text-meta text-quaternary">{note}</p>
    </article>
  );
}

export default function PromptPolishPage() {
  return (
    <main className="w-full bg-primary">
      {/* Intro: name left; what it is and how to get it right, bottoms aligned like /apps. */}
      <section className="pt-10 pb-12 md:pt-16 md:pb-16">
        <Container>
          <p className="font-mono text-meta text-quaternary">
            <Link href="/apps" className="outline-brand hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2">
              Free tools
            </Link>{" "}
            / Chrome extension
          </p>
          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              {/* The icon file has 16px of clear space around the artwork; pull it back so the tile lines up. */}
              <Image src="/extensions/prompt-polish/icon-128.png" alt="" width={128} height={128} priority className="-m-3 size-24" />
              <h1 className="mt-6 text-hero text-balance text-primary">
                Prompt Polish &amp; Token <span className="text-accent">Saver</span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-[65ch] text-body-lg text-pretty text-tertiary">
                A free Chrome extension for AI chat sites. Polish turns a rough prompt into a clear, structured one;
                Compress trims the filler from a long one before you send it.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
                {EXTENSION.storeUrl ? (
                  <Button
                    href={EXTENSION.storeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="xl"
                    color="primary"
                    iconTrailing={<ArrowUpRight data-icon />}
                  >
                    Add to Chrome
                  </Button>
                ) : (
                  <p className="inline-flex items-center gap-2.5 rounded-full border border-secondary bg-secondary px-4 py-2.5 text-ui text-secondary">
                    <span aria-hidden className="size-2 rounded-full bg-accent" />
                    Coming soon to the Chrome Web Store
                  </p>
                )}
                <Link href={PRIVACY_HREF} className={`text-ui ${linkClass}`}>
                  Privacy policy
                </Link>
              </div>
            </div>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-primary pt-5 md:mt-16 md:grid-cols-4">
            {FACTS.map((f) => (
              <div key={f.dt}>
                <dt className="font-mono text-meta text-quaternary">{f.dt}</dt>
                <dd className="mt-2 text-body text-primary">{f.dd}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* The pill at work: a real render of the extension's pill. */}
      <section className="pb-16 md:pb-24">
        <Container>
          <figure>
            <div className="overflow-hidden rounded-2xl border border-secondary shadow-xl">
              <Image
                src="/extensions/prompt-polish/site-polish.png"
                alt="A chat page whose prompt box reads “write cold email for my saas”. Above the box, the Prompt Polish pill has its menu open: General Structured, Coding / Debug, Step-by-Step Reasoning, Concise & Direct, and Compress."
                width={1480}
                height={1006}
                sizes="(min-width: 1280px) 1216px, 100vw"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-4 font-mono text-meta text-quaternary">
              The pill above the prompt box: pick a style, or press Alt+P for the general one.
            </figcaption>
          </figure>
        </Container>
      </section>

      {/* Why it exists */}
      <section className="border-t border-secondary py-16 md:py-24">
        <Container className="grid gap-8 lg:grid-cols-12 lg:gap-6">
          <h2 className="text-h2 text-balance text-primary lg:col-span-5">
            Better answers start with <span className="text-accent">the prompt</span>
          </h2>
          <div className="max-w-[65ch] space-y-5 text-body-lg text-pretty text-secondary lg:col-span-7">
            <p>
              I’ve watched a lot of people struggle with AI tools. Not because the tools are bad, but because writing
              a good prompt is hard, and nobody teaches it. A student asks Gemini to “do research on topic of use of
              photosynthesis” and gets a generic answer, because the AI had to guess their level, the length, what it’s
              for and which sources to trust.
            </p>
            <p>
              Prompt Polish turns that one line into a proper brief and has the AI ask for anything that’s missing. It
              also trims long prompts full of “could you please” and “basically”, which cost more tokens and say no
              more. It all happens in the chat box and runs entirely in the browser: no account, no server, nothing to
              send anywhere.
            </p>
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section className="pb-16 md:pb-24">
        <Container>
          <h2 className="text-h2 text-primary">
            How it <span className="text-accent">works</span>
          </h2>
          <ol className="mt-10 grid gap-6 md:mt-12 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <li key={step.title} className="rounded-3xl border border-secondary bg-secondary p-6 md:p-8">
                <p className="font-mono text-meta text-quaternary">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-6 text-h3 text-primary">{step.title}</h3>
                <p className="mt-2 text-body leading-relaxed text-pretty text-tertiary">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Before and after: the extension's real output. */}
      <section className="border-t border-secondary py-16 md:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="text-h2 text-balance text-primary lg:col-span-7">
              Before and <span className="text-accent">after</span>
            </h2>
            <p className="max-w-[65ch] text-body-lg text-pretty text-tertiary lg:col-span-5">
              Two prompts as they went in, and exactly what the extension put back in the box.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:mt-12 lg:grid-cols-2">
            <Example
              title="Polish"
              keys={
                <>
                  <Kbd>Alt</Kbd>+<Kbd>P</Kbd>
                </>
              }
              before={POLISH_BEFORE}
              after={POLISH_AFTER}
              note="General style. Fill in the [bracketed] line, then send."
            />
            <Example
              title="Compress"
              keys={
                <>
                  <Kbd>Alt</Kbd>+<Kbd>C</Kbd>
                </>
              }
              before={COMPRESS_BEFORE}
              after={COMPRESS_AFTER}
              note="134 → 85 tokens, 37% fewer. The meeting notes are untouched."
            />
          </div>
        </Container>
      </section>

      {/* The popup and what it does */}
      <section className="pb-16 md:pb-24">
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
          <figure className="lg:col-span-5">
            <Image
              src="/extensions/prompt-polish/site-popup.png"
              alt="The extension's popup: 18,432 tokens saved and 127 prompts polished, with this week's numbers, a switch for each of the five chat sites, and the choice between instant local templates and your own API key."
              width={640}
              height={1528}
              sizes="320px"
              className="mx-auto h-auto w-full max-w-80 rounded-xl border border-secondary shadow-xl lg:mx-0"
            />
          </figure>
          <div className="lg:col-span-7">
            <h2 className="text-h2 text-balance text-primary">
              Your savings, <span className="text-accent">at a glance</span>
            </h2>
            <ul className="mt-8 space-y-4">
              {FEATURES_LIST.map((feature) => (
                <li key={feature} className="flex gap-3 text-body-lg text-pretty text-secondary">
                  <Check aria-hidden className="mt-1 size-5 shrink-0 text-fg-brand-primary" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Privacy and what's next */}
      <section className="border-t border-secondary py-16 md:py-24">
        <Container className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-secondary bg-secondary p-6 md:p-8">
            <ShieldTick aria-hidden className="size-6 text-fg-brand-primary" />
            <h2 className="mt-6 text-h3 text-primary">Private by design</h2>
            <p className="mt-2 text-body text-pretty text-tertiary">
              Polish and Compress run in your browser, and nothing is collected. If you add your own API key, it stays on
              your computer, and the prompts you polish go straight from your browser to the provider you chose. Nothing
              passes through me.
            </p>
            <Link href={PRIVACY_HREF} className={`mt-6 inline-block text-ui ${linkClass}`}>
              Read the privacy policy
            </Link>
          </div>
          <div className="rounded-3xl border border-secondary bg-secondary p-6 md:p-8">
            <MessageChatCircle aria-hidden className="size-6 text-fg-brand-primary" />
            <h2 className="mt-6 text-h3 text-primary">This is the first version</h2>
            <p className="mt-2 text-body text-pretty text-tertiary">
              Version 1.0 covers the prompts I write most. I’ll keep improving the templates and adding sites. If
              something would make your prompts better, tell me.
            </p>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={`mt-6 inline-block text-ui ${linkClass}`}>
              Message me on LinkedIn
            </a>
          </div>
        </Container>
      </section>
    </main>
  );
}
