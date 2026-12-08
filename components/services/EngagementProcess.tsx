import Container from "@/components/layout/Container";

const STEPS = [
  {
    num: "01",
    label: "Intake",
    title: "Tell me what's happening",
    body: "Fill out the intake form below. No polished enterprise documentation needed. Just lay out where you're stuck, what you're shipping, or what's currently burning down.",
    note: "Input: short form",
  },
  {
    num: "02",
    label: "Triage",
    title: "Figure out what you actually need",
    body: "Not every issue requires a six-month multi-seat development project. Sometimes it's a focused two-week technical reset; sometimes it's a dedicated project lead to enforce accountability.",
    note: "Focus: honest diagnosis",
  },
  {
    num: "03",
    label: "Blueprint",
    title: "Define the engagement",
    body: "We define clear scope, communication channels, sprint cadences, and milestones. Whether embedded project management, dedicated build team, or hybrid consulting, you know what to expect.",
    note: "Spec: clear ownership",
  },
  {
    num: "04",
    label: "Execute",
    title: "Get moving",
    body: "Immediate kickoff. Ruthless clarity on who owns what, transparent daily/weekly reporting, and high-tempo execution that keeps leadership informed without micromanagement.",
    note: "Output: shipped work",
  },
];

export default function EngagementProcess() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-quaternary">How it works</p>
            <h2 className="mt-5 text-display-lg font-bold tracking-display text-balance text-primary md:text-[80px] md:leading-[0.95]">
              A predictable four-step framework.
            </h2>
          </div>
          <p className="text-lg text-pretty text-tertiary lg:col-span-5">
            Engineered to remove friction, kill bureaucracy, and get code and features into users&apos; hands.
          </p>
        </div>

        <ol className="mt-12 border-t border-primary md:mt-16">
          {STEPS.map((s) => (
            <li
              key={s.num}
              className="grid grid-cols-[3rem_1fr] gap-x-4 gap-y-2 border-b border-secondary py-6 md:grid-cols-12 md:gap-x-6 md:py-8"
            >
              <span className="row-span-3 font-mono text-xs text-quaternary md:col-span-1 md:row-span-1 md:pt-2">{s.num}</span>
              <div className="md:col-span-4">
                <p className="font-mono text-xs text-quaternary">{s.label}</p>
                <h3 className="mt-1 text-xl font-semibold tracking-display text-primary md:text-2xl">{s.title}</h3>
              </div>
              <p className="text-md text-tertiary md:col-span-5 md:pt-1">{s.body}</p>
              <p className="font-mono text-xs text-quaternary md:col-span-2 md:pt-2 md:text-right">{s.note}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
