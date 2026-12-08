import Container from "@/components/layout/Container";

const STATS = [
  { value: "5+", label: "Years in project & product management" },
  { value: "4", label: "Countries across distributed teams — NP, US, UA, BR" },
  { value: "4", label: "PM internship batches trained & placed" },
  { value: "3", label: "Commercial PM cohorts taught" },
];

export default function Numbers() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <h2 className="sr-only">In numbers</h2>
        <dl className="grid grid-cols-2 border-t border-primary md:grid-cols-4">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col justify-between gap-6 pt-6 pb-2 ${i % 2 === 1 ? "border-l border-secondary pl-4 md:pl-6" : ""} ${i === 2 ? "md:border-l md:border-secondary md:pl-6" : ""} ${i > 1 ? "mt-8 md:mt-0" : ""}`}
            >
              <dd className="font-poster text-[64px] leading-none text-primary md:text-[88px]">{s.value}</dd>
              <dt className="max-w-[16rem] text-sm text-tertiary">{s.label}</dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
