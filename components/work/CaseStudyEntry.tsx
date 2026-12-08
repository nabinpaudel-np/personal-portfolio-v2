import type { ReactNode } from "react";
import Container from "@/components/layout/Container";

/** Shared case opener: mono index row under a rule → company name → role. */
export function CaseHeader({
  index,
  category,
  scope,
  client,
  role,
}: {
  index: string;
  category: string;
  scope: string;
  client: string;
  role: string;
}) {
  return (
    <header className="border-t border-primary pt-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 font-mono text-xs text-quaternary">
        <span>
          {index} — {category}
        </span>
        <span>{scope}</span>
      </div>
      <h2 className="mt-8 text-display-md font-bold tracking-display text-balance text-primary md:text-display-xl">{client}</h2>
      <p className="mt-3 text-lg font-medium text-pretty text-brand-secondary md:text-xl">{role}</p>
    </header>
  );
}

export default function CaseStudyEntry({
  id,
  index,
  category,
  scope,
  client,
  role,
  summary,
  mandate,
  trajectory,
  metrics,
  children,
}: {
  id: string;
  index: string;
  category: string;
  scope: string;
  client: string;
  role: string;
  summary: string;
  mandate?: string;
  trajectory?: { phase: string; label: string; highlight?: boolean }[];
  metrics?: { value: string; label: string; sub?: string }[];
  children?: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 py-16 md:py-24">
      <Container>
        <CaseHeader index={index} category={category} scope={scope} client={client} role={role} />

        <div className="mt-10 grid grid-cols-1 gap-12 md:mt-14 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-10 lg:col-span-5">
            <p className="text-lg text-pretty text-tertiary">{summary}</p>

            {mandate && (
              <div className="border-t border-secondary pt-5">
                <p className="font-mono text-xs text-quaternary">Operating mandate</p>
                <p className="mt-3 text-lg text-primary">{mandate}</p>
              </div>
            )}

            {trajectory && (
              <div>
                <p className="font-mono text-xs text-quaternary">Progression</p>
                <ol className="mt-4 border-t border-primary">
                  {trajectory.map((t) => (
                    <li
                      key={t.phase}
                      className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-secondary py-3.5"
                    >
                      <span className="font-mono text-xs text-quaternary">{t.phase}</span>
                      <span
                        className={
                          t.highlight
                            ? "inline-flex items-center gap-2 text-md font-semibold text-primary"
                            : "text-md text-secondary"
                        }
                      >
                        {t.highlight && <span aria-hidden className="size-2 shrink-0 bg-brand-500" />}
                        {t.label}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-10 lg:col-span-7">
            {metrics && (
              <dl className="grid grid-cols-2 border-t border-primary sm:grid-cols-4">
                {metrics.map((m, i) => (
                  <div
                    key={m.label}
                    className={`flex flex-col gap-4 pt-5 pr-3 ${i % 2 === 1 ? "border-l border-secondary pl-4" : ""} ${i === 2 ? "sm:border-l sm:border-secondary sm:pl-4" : ""} ${i > 1 ? "mt-6 sm:mt-0" : ""}`}
                  >
                    <dd className="font-poster text-[40px] leading-none text-primary md:text-[52px]">{m.value}</dd>
                    <dt className="text-sm">
                      <span className="block font-semibold text-primary">{m.label}</span>
                      {m.sub && <span className="mt-0.5 block text-quaternary">{m.sub}</span>}
                    </dt>
                  </div>
                ))}
              </dl>
            )}
            {children}
          </div>
        </div>
      </Container>
    </section>
  );
}
