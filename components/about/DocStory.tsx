import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import {
  AlignLeft,
  Bold01,
  CheckDone01,
  ChevronDown,
  ClockRewind,
  CloudBlank01,
  Dotpoints01,
  FolderClosed,
  Image01,
  Italic01,
  LineHeight,
  Link01,
  Lock01,
  MessagePlusSquare,
  MessageTextSquare01,
  Minus,
  PaintPour,
  Plus,
  Printer,
  ReverseLeft,
  ReverseRight,
  SearchLg,
  Star01,
  Underline01,
} from "@untitledui/icons";

/**
 * "The longer version" on /about, set as a document in a word-processor window.
 * The window chrome is decorative (aria-hidden, nothing clickable). Words ink in from
 * grey to dark as each paragraph scrolls up — CSS scroll-driven animation, no JS
 * (styles/globals.css → "Doc story"). Browsers without support show the text dark.
 */

const STORY = [
  {
    lead: "I started as a project management intern",
    rest: "at Webpoint Solutions and grew into leading software delivery for international clients — distributed engineering and QA teams across the USA, Ukraine, Brazil and Nepal. I wrote the PM playbook, ran the sprint rituals, scoped the statements of work, and onboarded the next PM interns.",
  },
  {
    lead: "Along the way I kept starting things.",
    rest: "I co-founded Trainingpoint, an education business running practical tech bootcamps, and taught three PM cohorts myself. I built Sip Society, a coworking café in Kathmandu for founders, engineers and creatives. And I led product on Find Me University, an EdTech product that helps students cut through the noise of studying abroad.",
  },
  {
    lead: "I write code",
    rest: "and understand how modern software is put together — enough to speak the language, review the PRs, build with AI, and keep a team honest. I've also worked the commercial side: paid acquisition, funnels, and the unit economics that keep a business alive.",
  },
  {
    lead: "I think most PM education is too theoretical.",
    rest: "So I put people in front of real backlogs, real clients and real engineering trade-offs, and help them do useful work from day one.",
  },
];

const MENUS = ["File", "Edit", "View", "Insert", "Format", "Tools", "Extensions", "Help"];

const icon = "size-[18px] shrink-0";

function Divider() {
  return <span className="mx-1 h-5 w-px shrink-0 bg-quaternary" />;
}

function Dropdown({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={`flex shrink-0 items-center gap-1 px-1.5 ${className ?? ""}`}>
      {children}
      <ChevronDown className="size-3.5" />
    </span>
  );
}

/** One paragraph, split into word spans that carry their position (--p, 0→1). */
function RevealParagraph({ lead, rest, caret }: { lead: string; rest: string; caret?: boolean }) {
  const words = [
    ...lead.split(" ").map((text) => ({ text, strong: true })),
    ...rest.split(" ").map((text) => ({ text, strong: false })),
  ];
  return (
    <p className="doc-reveal">
      {words.map((w, i) => (
        <span
          key={i}
          className={w.strong ? "font-semibold" : undefined}
          style={{ "--p": (i / words.length).toFixed(3) } as CSSProperties}
        >
          {w.text}{" "}
        </span>
      ))}
      {caret && <i aria-hidden className="doc-caret" />}
    </p>
  );
}

export default function DocStory() {
  return (
    <div className="overflow-clip rounded-3xl border border-secondary bg-secondary">
      <h2 className="sr-only">The longer version</h2>
      {/* Window chrome — decorative. */}
      <div aria-hidden className="text-primary select-none">
        <div className="flex items-center gap-3 px-3 pt-3 md:px-4">
          {/* Generic document glyph. */}
          <span className="relative block h-9 w-7 shrink-0 rounded-[3px] bg-accent">
            <span className="absolute top-0 right-0 size-2.5 rounded-bl-[2px] bg-accent-hover" />
            <span className="absolute inset-x-1.5 top-4 space-y-[3px]">
              <span className="block h-[2px] bg-on-accent" />
              <span className="block h-[2px] bg-on-accent" />
              <span className="block h-[2px] w-2/3 bg-on-accent" />
            </span>
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2.5">
              <span className="truncate font-display text-h4">The longer version</span>
              <Star01 className="hidden size-4 shrink-0 text-fg-tertiary sm:block" />
              <FolderClosed className="hidden size-4 shrink-0 text-fg-tertiary sm:block" />
              <CloudBlank01 className="hidden size-4 shrink-0 text-fg-tertiary sm:block" />
            </div>
            <div className="mt-0.5 flex gap-3.5 overflow-hidden text-ui whitespace-nowrap text-secondary">
              {MENUS.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
          </div>

          <ClockRewind className="hidden size-5 shrink-0 text-fg-tertiary md:block" />
          <MessageTextSquare01 className="hidden size-5 shrink-0 text-fg-tertiary md:block" />
          <span className="hidden shrink-0 items-center gap-2 rounded-full bg-accent px-4 py-2 text-ui text-on-accent sm:flex">
            <Lock01 className="size-4" />
            Share
          </span>
          <span className="relative size-8 shrink-0 overflow-hidden rounded-full bg-tertiary">
            <Image src="/NabinPaudel.jpg" alt="" fill sizes="32px" className="object-cover object-[50%_20%]" />
          </span>
        </div>

        {/* Toolbar — clipped on narrow screens, like a squeezed window. */}
        <div className="mx-2 mt-2 mb-1 flex h-10 items-center gap-1 overflow-hidden rounded-full bg-tertiary px-3 text-ui whitespace-nowrap text-fg-tertiary md:mx-3">
          <SearchLg className={icon} />
          <span className="w-1.5 shrink-0" />
          <ReverseLeft className={icon} />
          <ReverseRight className={icon} />
          <Printer className={icon} />
          <CheckDone01 className={icon} />
          <PaintPour className={icon} />
          <Divider />
          <Dropdown>100%</Dropdown>
          <Divider />
          <Dropdown className="w-28 justify-between">Normal text</Dropdown>
          <Divider />
          <Dropdown className="w-20 justify-between">Inter</Dropdown>
          <Divider />
          <Minus className="size-4 shrink-0" />
          <span className="shrink-0 rounded-[3px] border border-primary px-1.5 text-meta text-primary">11</span>
          <Plus className="size-4 shrink-0" />
          <Divider />
          <Bold01 className={icon} />
          <Italic01 className={icon} />
          <Underline01 className={icon} />
          <span className="shrink-0 border-b-[3px] border-accent text-primary px-0.5 font-semibold leading-4">A</span>
          <Divider />
          <Link01 className={icon} />
          <MessagePlusSquare className={icon} />
          <Image01 className={icon} />
          <Divider />
          <AlignLeft className={icon} />
          <LineHeight className={icon} />
          <Dotpoints01 className={icon} />
        </div>

        {/* Ruler */}
        <div className="hidden h-6 items-end border-b border-secondary px-10 md:flex">
          <span className="h-2 w-full bg-[repeating-linear-gradient(to_right,var(--color-fg-quaternary)_0_1px,transparent_1px_12px)]" />
        </div>
      </div>

      {/* Canvas + page */}
      <div className="bg-primary px-3 py-4 md:px-8 md:py-8">
        <div className="border border-secondary bg-secondary px-5 py-7 text-body-lg text-primary md:px-12 md:py-12">
          <div className="space-y-5">
            {STORY.map((p, i) => (
              <RevealParagraph key={p.lead} lead={p.lead} rest={p.rest} caret={i === STORY.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
