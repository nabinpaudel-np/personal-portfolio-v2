import { ArrowRight } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import Container from "@/components/layout/Container";
import { CONTACT_HREF } from "@/lib/site";

const MODELS = [
  {
    for: "For teams with developers",
    title: "Lead your team",
    sub: "Independent project management",
    body: "You already have developers, designers, or marketers. You need someone to own the roadmap, remove friction, manage scope, and make the whole engine move.",
    points: [
      "Sprint planning, backlog grooming, and WBS mapping",
      "Stakeholder management and executive reporting",
      "Risk isolation, QA gating, and cross-team sync",
    ],
    cta: "I need project leadership",
  },
  {
    for: "For founders with a vision",
    title: "Build it with me",
    sub: "Managed development & growth",
    body: "You have the idea. You don't have the execution team. I assemble and lead the specialists — designers, engineers, growth marketers — to ship your build.",
    points: [
      "Technical discovery, architecture, and wireframing",
      "Vetted developers and designers picked for your stack",
      "One point of accountability: you talk to me, I deliver",
    ],
    cta: "I have a project",
  },
];

export default function WaysToWork() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="text-display-lg font-bold tracking-display text-balance text-primary md:text-[80px] md:leading-[0.95] lg:col-span-8">
            Two ways to work together.
          </h2>
          <p className="text-lg text-pretty text-tertiary lg:col-span-4">
            Embedded leadership for the team you already have, or a full execution crew for the thing you haven&apos;t built yet.
          </p>
        </div>

        <div className="mt-12 grid border-t border-primary md:mt-16 lg:grid-cols-2">
          {MODELS.map((m, i) => (
            <article key={m.title} className={`flex flex-col pt-8 pb-4 ${i === 1 ? "mt-8 border-t border-secondary lg:mt-0 lg:border-t-0 lg:border-l lg:pl-12" : "lg:pr-12"}`}>
              <div className="flex items-baseline justify-between gap-4 font-mono text-xs text-quaternary">
                <span>0{i + 1}</span>
                <span>{m.for}</span>
              </div>
              <h3 className="mt-6 text-display-md font-bold tracking-display text-primary md:text-display-lg">{m.title}</h3>
              <p className="mt-2 text-md font-medium text-brand-secondary">{m.sub}</p>
              <p className="mt-5 max-w-lg text-lg text-tertiary">{m.body}</p>

              <ul className="mt-8">
                {m.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 border-t border-secondary py-3.5 text-md text-primary">
                    <span aria-hidden className="mt-2 size-2 shrink-0 bg-brand-500" />
                    {p}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button href={CONTACT_HREF} size="lg" color={i === 0 ? "primary" : "secondary"} iconTrailing={<ArrowRight data-icon />}>
                  {m.cta}
                </Button>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
