import Container from "@/components/layout/Container";
import { cx } from "@/utils/cx";

const STEPS = [
  { title: "Deconstruct", body: "Scope & true bottlenecks" },
  { title: "Architect", body: "WBS & team alignment" },
  { title: "Ship cadence", body: "Daily QA & rapid cycles" },
  { title: "Validated outcome", body: "Live software in production", highlight: true },
];

export default function WorkflowDiagram() {
  return (
    <section className="bg-neutral-950 text-white">
      <Container className="py-16 md:py-24">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="text-display-lg font-bold tracking-display text-balance md:text-[80px] md:leading-[0.95] lg:col-span-7">
            Zero bloat. Disciplined velocity.
          </h2>
          <p className="text-lg text-pretty text-neutral-400 lg:col-span-5">
            Standard software agencies pad headcounts and stretch timelines. My operating rhythm centers on lean sprints,
            direct developer coordination, and clear deliverables verified at every step.
          </p>
        </div>

        <ol aria-label="Sprint discipline map" className="mt-12 grid border-t border-white/20 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className={cx(
                "flex flex-col gap-10 border-b border-white/15 py-6 sm:pr-6 lg:border-b-0",
                i % 2 === 1 && "sm:border-l sm:border-white/15 sm:pl-6",
                i === 2 && "lg:border-l lg:border-white/15 lg:pl-6",
              )}
            >
              <span className="flex items-center justify-between font-mono text-xs text-neutral-500">
                0{i + 1}
                {i < STEPS.length - 1 && (
                  <span aria-hidden className="hidden lg:inline">
                    →
                  </span>
                )}
              </span>
              <div>
                <h3 className={cx("text-2xl font-semibold tracking-display", s.highlight ? "text-brand-500" : "text-white")}>
                  {s.title}
                </h3>
                <p className="mt-1 text-md text-neutral-400">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
