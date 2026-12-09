import type { Metadata } from "next";
import type { FC, SVGProps } from "react";
import Link from "next/link";
import { ArrowUpRight, Calculator, CursorClick02, Dropper, LetterSpacing01, MagicWand02, QrCode01 } from "@untitledui/icons";
import Container from "@/components/layout/Container";
import { LISTED_EXTENSIONS, MINI_APPS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free Tools",
  description: "Small free tools: a QR code generator, a character counter and a calculator. No sign-up, nothing to install.",
};

type Icon = FC<SVGProps<SVGSVGElement>>;

const ICONS: Record<(typeof MINI_APPS)[number]["slug"], Icon> = {
  qr: QrCode01,
  counter: LetterSpacing01,
  calculator: Calculator,
};

const EXTENSION_ICONS: Record<(typeof LISTED_EXTENSIONS)[number]["slug"], Icon> = {
  "color-picker": Dropper,
  "character-counter": CursorClick02,
  "prompt-polish": MagicWand02,
};

function ToolCard({ href, icon: Icon, label, description, meta, external = false }: {
  href: string;
  icon: Icon;
  label: string;
  description: string;
  meta: string;
  external?: boolean;
}) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group flex h-full flex-col rounded-3xl border border-secondary bg-secondary p-6 outline-brand transition-colors duration-150 hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-4 md:p-8"
      >
        <span className="flex items-start justify-between gap-4">
          <span className="flex size-12 items-center justify-center rounded-lg bg-tertiary">
            <Icon aria-hidden className="size-6 text-fg-brand-primary" />
          </span>
          <ArrowUpRight
            aria-hidden
            className="size-6 text-fg-quaternary transition duration-300 ease-out group-hover:rotate-45 group-hover:text-fg-brand-primary"
          />
        </span>
        <h3 className="mt-8 text-h3 text-primary decoration-accent decoration-2 underline-offset-[6px] group-hover:underline">
          {label}
        </h3>
        <p className="mt-2 text-body text-pretty text-tertiary">{description}</p>
        <p className="mt-auto pt-6 font-mono text-meta text-quaternary">{meta}</p>
      </a>
    </li>
  );
}

/**
 * The tools index. The tools themselves are plain HTML pages in public/apps/ (served as-is at their
 * old URLs), so the cards are <a>, not next/link. Add a tool to MINI_APPS in lib/site.ts and give
 * it an icon here. Chrome extensions appear in their own section once they have a page here or a
 * store link (EXTENSIONS in lib/site.ts).
 */
export default function AppsPage() {
  return (
    <main className="w-full bg-primary">
      <section className="pt-10 pb-16 md:pt-16 md:pb-24">
        <Container>
          {/* Same split as the tool pages and "Selected work": title left, intro right, bottoms aligned. */}
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h1 className="text-hero text-balance text-primary lg:col-span-7">
              Free <span className="text-accent">tools</span>
            </h1>
            <p className="max-w-[65ch] text-body-lg text-pretty text-tertiary lg:col-span-5">
              Small tools I built and keep free. No sign-up, nothing to install: open one and use it.
            </p>
          </div>

          <h2 className="sr-only">Web tools</h2>
          <ul className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
            {MINI_APPS.map((app) => (
              <ToolCard key={app.href} href={app.href} icon={ICONS[app.slug]} label={app.label} description={app.description} meta={app.meta} />
            ))}
          </ul>

          {LISTED_EXTENSIONS.length > 0 && (
            <>
              <div className="mt-20 grid gap-6 border-t border-secondary pt-12 md:mt-28 md:pt-16 lg:grid-cols-12 lg:items-end">
                <h2 className="text-h2 text-balance text-primary lg:col-span-7">
                  Chrome <span className="text-accent">extensions</span>
                </h2>
                <p className="max-w-[65ch] text-body-lg text-pretty text-tertiary lg:col-span-5">
                  The same idea, built into your browser, so they work on any page you&rsquo;re reading.
                </p>
              </div>
              <ul className="mt-10 grid gap-6 md:mt-12 md:grid-cols-2 lg:grid-cols-3">
                {LISTED_EXTENSIONS.map((ext) => (
                  <ToolCard
                    key={ext.slug}
                    href={ext.page || ext.storeUrl}
                    icon={EXTENSION_ICONS[ext.slug]}
                    label={ext.label}
                    description={ext.description}
                    meta={ext.storeUrl ? "Free · Chrome Web Store" : "Chrome extension · Coming soon"}
                    external={!ext.page}
                  />
                ))}
              </ul>
            </>
          )}

          <p className="mt-16 max-w-[65ch] text-body text-pretty text-tertiary md:mt-20">
            None of these tools collect your data.{" "}
            <Link
              href="/apps/privacy-policy"
              className="font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 outline-brand hover:decoration-fg-primary focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Read the privacy policy
            </Link>
          </p>
        </Container>
      </section>
    </main>
  );
}
