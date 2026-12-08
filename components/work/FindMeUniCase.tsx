import Container from "@/components/layout/Container";
import { CaseHeader } from "./CaseStudyEntry";

const POINTS = [
  "Comprehensive university data architecture",
  "Curated matching logic & program verification",
  "Community-driven advice engine",
];

const LAYERS = [
  {
    label: "Layer 01",
    title: "Data harvest",
    body: "Structured global institution records, accreditation checks, fee matrices.",
  },
  {
    label: "Layer 02",
    title: "Matching matrix",
    body: "Prerequisite matching algorithm filtering GPA, budget, and test criteria.",
  },
  {
    label: "Layer 03",
    title: "Student node",
    body: "Actionable application checklists and peer guidance channels.",
  },
];

export default function FindMeUniCase() {
  return (
    <section id="findme-uni" className="scroll-mt-20 py-16 md:py-24">
      <Container>
        <CaseHeader
          index="04"
          category="Product & platform"
          scope="Global EdTech"
          client="Find Me University"
          role="Co-founder / builder"
        />

        <div className="mt-10 grid grid-cols-1 gap-12 md:mt-14 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-10 lg:col-span-5">
            <div>
              <p className="text-lg text-pretty text-tertiary">
                An EdTech product engineered to dismantle the high friction and misinformation students face when
                evaluating overseas education. Led product roadmapping, data schema design for international university
                catalogues, and student community onboarding.
              </p>

              <ul className="mt-8">
                {POINTS.map((p) => (
                  <li key={p} className="flex items-start gap-3 border-t border-secondary py-3.5 text-md text-primary">
                    <span aria-hidden className="mt-2 size-2 shrink-0 bg-brand-500" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-secondary pt-5">
              <p className="font-mono text-xs text-quaternary">Product status</p>
              <p className="mt-3 text-lg font-semibold text-primary">Active development & pilot cohort evaluation</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-primary pt-5 font-mono text-xs text-quaternary">
              <p>How it fits together</p>
              <p>Product v1.2</p>
            </div>

            <ol className="mt-2 grid grid-cols-1 sm:grid-cols-3">
              {LAYERS.map((l, i) => (
                <li
                  key={l.label}
                  className={`border-b border-secondary py-6 sm:border-b-0 ${i > 0 ? "sm:border-l sm:pl-5" : ""} ${i < 2 ? "sm:pr-5" : ""}`}
                >
                  <p className="font-mono text-xs text-quaternary">{l.label}</p>
                  <p className="mt-3 text-xl font-semibold tracking-display text-primary">{l.title}</p>
                  <p className="mt-2 text-md text-tertiary">{l.body}</p>
                </li>
              ))}
            </ol>

            {/* Pipeline strip: data → matching → student, with the orange step as the output. */}
            <div aria-hidden className="mt-8 bg-neutral-950 p-6 md:p-8">
              <div className="grid grid-cols-4 gap-1.5">
                <div className="h-3 bg-neutral-700" />
                <div className="col-span-2 h-3 bg-neutral-700" />
                <div className="h-3 bg-brand-500" />
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-neutral-400">
                <span>Dynamic program matching</span>
                <span>Direct student query routing</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
