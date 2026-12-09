const STATS = [
  { value: "5+", label: "Years in project & product management" },
  { value: "4", label: "Countries across distributed teams — NP, US, UA, BR" },
  { value: "4", label: "PM internship batches trained & placed" },
  { value: "3", label: "Commercial PM cohorts taught" },
];

/** The hero's bottom strip: small white figures over the photo (above their label on phones, beside it from md). Lives inside <Hero>. */
export default function Numbers() {
  return (
    <>
      <h2 className="sr-only">In numbers</h2>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col gap-2 md:flex-row md:items-start md:gap-3">
            <dd className="min-w-[2ch] font-display text-h3 tabular-nums text-white">{s.value}</dd>
            <dt className="max-w-[15rem] text-meta text-white/65">{s.label}</dt>
          </div>
        ))}
      </dl>
    </>
  );
}
