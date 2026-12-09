import { Infinity as InfinityIcon } from "@untitledui/icons";
import Container from "@/components/layout/Container";

const ITEMS = [
  {
    metric: "04",
    sub: "Field execution",
    title: "Internship batches trained",
    body: "Designed real-world training tracks. Took candidates with zero commercial experience and coached them into functional software delivery professionals.",
    foot: "Outcome: Industry placement",
  },
  {
    metric: "03",
    sub: "Curriculum instructor",
    title: "PM cohorts at Trainingpoint",
    body: "Taught end-to-end agile methodology, scope negotiation, pre-sales SOW preparation, and stakeholder communications to aspiring product leaders.",
    foot: "Platform: Trainingpoint Ed",
  },
  {
    metric: "02",
    sub: "Accredited education",
    title: "Pearson UK-aligned cohorts",
    body: "Delivered rigorous project management instruction aligned with Pearson UK standards at Kingsway Academy, bridging formal academic criteria with daily software execution.",
    foot: "Institution: Kingsway Academy",
  },
  {
    metric: null,
    sub: "One-on-one guidance",
    title: "Early career mentoring",
    body: "Ongoing tactical support for junior PMs, QA engineers, and founders navigating their first major product deployments or career pivots.",
    foot: "Mode: Asynchronous & tactical",
  },
];

export default function TeachingMentoring() {
  return (
    <section className="bg-secondary">
      <Container className="py-16 md:py-24">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-meta text-quaternary">Teaching & mentoring</p>
            <h2 className="mt-5 text-h2 text-balance">
              I&apos;ve spent a lot of time helping other people get started.
            </h2>
          </div>
          <p className="text-body-lg max-w-[65ch] text-pretty text-tertiary lg:col-span-5">
            Theoretical PM education is broken. I believe in taking raw talent, putting them directly in front of Jira
            backlogs, complex client expectations, and practical engineering dynamics so they produce impact on Day 1.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 border-t border-primary md:mt-16 md:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((it, i) => (
            <li
              key={it.title}
              className={`flex flex-col justify-between border-b border-secondary py-8 lg:border-b-0 ${i % 2 === 1 ? "md:border-l md:pl-6" : "md:pr-6"} ${i === 2 ? "lg:border-l lg:pl-6" : ""}`}
            >
              <div>
                {it.metric ? (
                  <p className="font-display text-h2 tabular-nums text-accent">{it.metric}</p>
                ) : (
                  <InfinityIcon aria-label="Ongoing" role="img" className="h-[56px] w-16 text-accent md:h-[72px] md:w-20" />
                )}
                <p className="mt-6 font-mono text-meta text-quaternary">{it.sub}</p>
                <h3 className="mt-2 text-h3">{it.title}</h3>
                <p className="mt-2 text-body text-tertiary">{it.body}</p>
              </div>
              <p className="mt-6 border-t border-secondary pt-4 text-body text-quaternary">{it.foot}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
