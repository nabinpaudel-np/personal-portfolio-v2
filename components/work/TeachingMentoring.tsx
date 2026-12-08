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
    <section className="bg-neutral-950 text-white">
      <Container className="py-16 md:py-24">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-neutral-500">Teaching & mentoring</p>
            <h2 className="mt-5 text-display-md font-bold tracking-display text-balance md:text-display-xl">
              I&apos;ve spent a lot of time helping other people get started.
            </h2>
          </div>
          <p className="text-lg text-pretty text-neutral-400 lg:col-span-5">
            Theoretical PM education is broken. I believe in taking raw talent, putting them directly in front of Jira
            backlogs, complex client expectations, and practical engineering dynamics so they produce impact on Day 1.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 border-t border-white/20 md:mt-16 md:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((it, i) => (
            <li
              key={it.title}
              className={`flex flex-col justify-between border-b border-white/15 py-8 lg:border-b-0 ${i % 2 === 1 ? "md:border-l md:pl-6" : "md:pr-6"} ${i === 2 ? "lg:border-l lg:pl-6" : ""}`}
            >
              <div>
                {it.metric ? (
                  <p className="font-poster text-[56px] leading-none text-brand-500 md:text-[72px]">{it.metric}</p>
                ) : (
                  <InfinityIcon aria-label="Ongoing" role="img" className="h-[56px] w-16 text-brand-500 md:h-[72px] md:w-20" />
                )}
                <p className="mt-6 font-mono text-xs text-neutral-500">{it.sub}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-display">{it.title}</h3>
                <p className="mt-2 text-md text-neutral-400">{it.body}</p>
              </div>
              <p className="mt-6 border-t border-white/15 pt-4 text-sm text-neutral-500">{it.foot}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
