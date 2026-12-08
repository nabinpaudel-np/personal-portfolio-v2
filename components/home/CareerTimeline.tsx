import Container from "@/components/layout/Container";
import { MILESTONES } from "@/lib/profile";

export default function CareerTimeline() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="text-display-lg font-bold tracking-display text-primary md:text-[80px] md:leading-[0.95] lg:col-span-7">
            How I got here.
          </h2>
          <p className="text-lg text-pretty text-tertiary lg:col-span-5">
            A career that started with a project management internship and turned into cross-border technical leadership,
            venture building, and education.
          </p>
        </div>

        <ol className="mt-12 border-t border-primary md:mt-16">
          {MILESTONES.map((m, i) => (
            <li
              key={m.title}
              aria-current={m.now ? "step" : undefined}
              className="grid grid-cols-[3rem_1fr] gap-x-4 gap-y-1 border-b border-secondary py-5 md:grid-cols-12 md:gap-x-6 md:py-6"
            >
              <span className="row-span-3 font-mono text-xs text-quaternary md:col-span-1 md:row-span-1 md:pt-1.5">0{i + 1}</span>
              <h3 className="flex items-center gap-3 text-xl font-semibold tracking-display text-primary md:col-span-3">
                {m.title}
                {m.now && (
                  <span className="bg-brand-500 px-1.5 py-0.5 font-mono text-[11px] leading-none font-medium text-neutral-950 uppercase">
                    Now
                  </span>
                )}
              </h3>
              <p className="text-md text-secondary md:col-span-3 md:pt-1">{m.org}</p>
              <p className="text-md text-tertiary md:col-span-5 md:pt-1">{m.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
