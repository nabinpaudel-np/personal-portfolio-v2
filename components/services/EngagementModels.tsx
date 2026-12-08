"use client";

import { ArrowRight } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import Container from "@/components/layout/Container";
import { cx } from "@/utils/cx";

const SERVICES = [
  {
    track: "Track 01",
    label: "Service A / Embedded PM",
    title: "Independent project lead",
    sub: "You have the team. I'll help run it.",
    fit: "Ideal for startups, high-growth businesses with internal staff, companies with gifted developers but no strong PM, or overloaded founders currently playing project traffic cop.",
    responsibilities: "Direct responsibilities",
    items: [
      "Discovery & requirements",
      "Scope & WBS hierarchy",
      "Roadmap & sprint planning",
      "Stakeholder management",
      "Agile delivery & strict QA",
      "Risk radar & retrospectives",
    ],
    accent: "Process improvement & knowledge systems",
    quote: "I don't just manage tasks. I help the team understand what matters, what happens next, and who owns it.",
    cite: "Nabin Paudel",
    cta: "I need project leadership",
    trackValue: "I need help leading my existing team",
  },
  {
    track: "Track 02",
    label: "Service B / Full execution",
    title: "Build with my team",
    sub: "You have the problem. We can build the solution.",
    fit: "For projects that require turnkey engineering and execution rather than just coordination. I bring together vetted senior developers, designers, and growth tacticians and oversee end-to-end delivery.",
    responsibilities: "Deployed capabilities",
    items: [
      "Product & system discovery",
      "UI/UX & high-fidelity design",
      "Full-stack web & mobile",
      "Rigorous QA & deployment",
      "Technical SEO & infrastructure",
      "Paid acquisition & channels",
    ],
    accent: "Product launch & iteration loops",
    quote: "You work with Nabin. Nabin brings the right people.",
    quoteSub:
      "No middleman layers. No junior handoffs. You get senior architectural oversight paired with laser-focused execution specialists.",
    cta: "Tell me what you're building",
    trackValue: "I want a project built",
  },
];

export default function EngagementModels({ onTrackSelect }: { onTrackSelect?: (v: string) => void }) {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-quaternary">Engagement models</p>
            <h2 className="mt-5 text-display-lg font-bold tracking-display text-balance text-primary md:text-[80px] md:leading-[0.95]">
              Two ways to work together.
            </h2>
          </div>
          <p className="text-lg text-pretty text-tertiary lg:col-span-5">
            Embedded leadership for the team you already have, or a full execution crew for the thing you haven&apos;t built
            yet.
          </p>
        </div>

        <div className="mt-12 grid border-t border-primary md:mt-16 lg:grid-cols-2">
          {SERVICES.map((s, i) => (
            <article
              key={s.track}
              className={cx(
                "flex flex-col pt-8 pb-4",
                i === 1 ? "mt-8 border-t border-secondary lg:mt-0 lg:border-t-0 lg:border-l lg:pl-12" : "lg:pr-12",
              )}
            >
              <div className="flex items-baseline justify-between gap-4 font-mono text-xs text-quaternary">
                <span>{s.track}</span>
                <span>{s.label}</span>
              </div>

              <h3 className="mt-6 text-display-md font-bold tracking-display text-primary md:text-display-lg">{s.title}</h3>
              <p className="mt-2 text-md font-medium text-brand-secondary">{s.sub}</p>
              <p className="mt-5 max-w-lg text-lg text-tertiary">{s.fit}</p>

              <h4 className="mt-10 font-mono text-xs text-quaternary">{s.responsibilities}</h4>
              <ul className="mt-3">
                {[...s.items, s.accent].map((it) => (
                  <li key={it} className="flex items-start gap-3 border-t border-secondary py-3.5 text-md text-primary">
                    <span aria-hidden className="mt-2 size-2 shrink-0 bg-brand-500" />
                    {it}
                  </li>
                ))}
              </ul>

              <figure className="mt-8 border-l-2 border-brand-500 pl-5">
                <blockquote className="text-xl font-medium tracking-display text-pretty text-primary">
                  &ldquo;{s.quote}&rdquo;
                </blockquote>
                {s.quoteSub && <p className="mt-2 text-md text-tertiary">{s.quoteSub}</p>}
                {s.cite && <figcaption className="mt-3 font-mono text-xs text-quaternary">— {s.cite}</figcaption>}
              </figure>

              <div className="mt-auto pt-10">
                <Button
                  href="#inquiry-station"
                  onClick={() => onTrackSelect?.(s.trackValue)}
                  size="xl"
                  color={i === 0 ? "primary" : "secondary"}
                  iconTrailing={ArrowRight}
                >
                  {s.cta}
                </Button>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
