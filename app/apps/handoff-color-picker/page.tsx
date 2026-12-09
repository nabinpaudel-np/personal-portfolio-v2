import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, MessageChatCircle, ShieldTick } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import Container from "@/components/layout/Container";
import { EXTENSIONS, LINKEDIN_URL } from "@/lib/site";

const EXTENSION = EXTENSIONS.find((e) => e.slug === "color-picker")!;

export const metadata: Metadata = {
  title: "Handoff Color Picker for Chrome",
  description:
    "A free Chrome extension for checking UI colors before handoff: pick any pixel with a zoomed loupe and copy it as HEX, RGB or HSL.",
};

/**
 * The Handoff Color Picker's page (source in extensions/color-picker). Images come from
 * `python3 extensions/store/make-images.py`, which renders them from the real extension into
 * public/extensions/color-picker/. Set `storeUrl` in EXTENSIONS (lib/site.ts) and "Coming soon"
 * turns into an "Add to Chrome" button.
 */

const FACTS = [
  { dt: "Version", dd: "1.0, the first release" },
  { dt: "Works in", dd: "Google Chrome 102+" },
  { dt: "Shortcut", dd: "Alt+Shift+C" },
  { dt: "Data collected", dd: "None" },
];

const STEPS: { title: string; body: ReactNode }[] = [
  {
    title: "Start",
    body: (
      <>
        Click the toolbar button, or press <Kbd>Alt</Kbd>+<Kbd>Shift</Kbd>+<Kbd>C</Kbd> (<Kbd>Option</Kbd> instead
        of <Kbd>Alt</Kbd> on a Mac).
      </>
    ),
  },
  {
    title: "Pick",
    body: (
      <>
        Move over the page: the loupe shows the pixels under your cursor. The arrow keys nudge it one pixel at a time
        (hold <Kbd>Shift</Kbd> for ten). Click to pick, <Kbd>Esc</Kbd> to cancel.
      </>
    ),
  },
  {
    title: "Copy",
    body: "The color is copied as HEX. Open the popup to copy it as RGB or HSL, or to go back to a recent pick.",
  },
];

const FEATURES_LIST = [
  "A zoomed loupe with a pixel grid, accurate to a single screen pixel",
  "HEX copied on click, with RGB and HSL one click away in the popup",
  "Your last 24 colors, so you can compare several elements in one pass",
  "Works on text, images, gradients, canvas and video: it reads what’s on screen",
  "A keyboard shortcut you can change at chrome://extensions/shortcuts",
  "A popup that follows your system’s light or dark mode",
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

export default function HandoffColorPickerPage() {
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
              <Image src="/extensions/color-picker/icon-128.png" alt="" width={128} height={128} priority className="-m-3 size-24" />
              <h1 className="mt-6 text-hero text-balance text-primary">
                Handoff Color <span className="text-accent">Picker</span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-[65ch] text-body-lg text-pretty text-tertiary">
                A free Chrome extension for checking UI colors before handoff. Pick any pixel on a page with a zoomed
                loupe and copy it as HEX, RGB or HSL.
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
                <Link href="/apps/privacy-policy" className={`text-ui ${linkClass}`}>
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

      {/* The loupe at work: a real render from the extension. */}
      <section className="pb-16 md:pb-24">
        <Container>
          <figure>
            <div className="overflow-hidden rounded-2xl border border-secondary shadow-xl">
              <Image
                src="/extensions/color-picker/site-pick.png"
                alt="The Handoff Color Picker's loupe over a colorful web page, magnifying the pixels where an orange sky meets a teal hill, with the picked color #2BA59A shown below it."
                width={1480}
                height={1006}
                sizes="(min-width: 1280px) 1216px, 100vw"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-4 font-mono text-meta text-quaternary">
              The loupe on a page: one click copies #2BA59A.
            </figcaption>
          </figure>
        </Container>
      </section>

      {/* Why it exists */}
      <section className="border-t border-secondary py-16 md:py-24">
        <Container className="grid gap-8 lg:grid-cols-12 lg:gap-6">
          <h2 className="text-h2 text-balance text-primary lg:col-span-5">
            Made for the final <span className="text-accent">UI review</span>
          </h2>
          <div className="max-w-[65ch] space-y-5 text-body-lg text-pretty text-secondary lg:col-span-7">
            <p>
              I’m a project manager. Before a design goes to development, or a build goes to the client, I do a final
              review of the UI, and a lot of it is color: is this button the exact brand color or a near miss, does the
              hover state match the design file, did the gradient come out the way it was designed?
            </p>
            <p>
              I wanted a picker I could reach for many times a day: quick, exact to the pixel, and keeping nothing but
              the colors I pick. So I built one.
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

      {/* The popup and what it does */}
      <section className="border-t border-secondary py-16 md:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
          <figure className="lg:col-span-5">
            <Image
              src="/extensions/color-picker/site-popup.png"
              alt="The extension's popup: the picked color #2BA59A as HEX, RGB and HSL, with the HEX row marked Copied, and a grid of recent colors."
              width={640}
              height={964}
              sizes="320px"
              className="mx-auto h-auto w-full max-w-80 rounded-xl border border-secondary shadow-xl lg:mx-0"
            />
          </figure>
          <div className="lg:col-span-7">
            <h2 className="text-h2 text-balance text-primary">
              Every format, <span className="text-accent">one click</span> away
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
      <section className="pb-16 md:pb-24">
        <Container className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-secondary bg-secondary p-6 md:p-8">
            <ShieldTick aria-hidden className="size-6 text-fg-brand-primary" />
            <h2 className="mt-6 text-h3 text-primary">Private by design</h2>
            <p className="mt-2 text-body text-pretty text-tertiary">
              It only runs on a tab when you start it, and it never sends anything anywhere. Your recent colors stay in
              Chrome’s storage on your computer.
            </p>
            <Link href="/apps/privacy-policy" className={`mt-6 inline-block text-ui ${linkClass}`}>
              Read the privacy policy
            </Link>
          </div>
          <div className="rounded-3xl border border-secondary bg-secondary p-6 md:p-8">
            <MessageChatCircle aria-hidden className="size-6 text-fg-brand-primary" />
            <h2 className="mt-6 text-h3 text-primary">This is the first version</h2>
            <p className="mt-2 text-body text-pretty text-tertiary">
              Version 1.0 covers the checks I do most often in my own reviews. I’ll keep adding to it in the coming
              releases. If something would make your UI reviews easier, tell me.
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
