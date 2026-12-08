import Container from "@/components/layout/Container";
import { cx } from "@/utils/cx";

const METRICS = [
  { value: "02", label: "Core operating tracks" },
  { value: "04", label: "Countries distributed" },
  { value: "100%", label: "Direct Nabin ownership" },
  { value: "<48h", label: "Triage & mobilization" },
];

export default function MetricsRibbon() {
  return (
    <section className="pt-12 pb-16 md:pt-16 md:pb-24">
      <Container>
        <h2 className="sr-only">At a glance</h2>
        <dl className="grid grid-cols-2 border-t border-primary md:grid-cols-4">
          {METRICS.map((m, i) => (
            <div
              key={m.label}
              className={cx(
                "flex flex-col justify-between gap-6 pt-6 pb-2",
                i % 2 === 1 && "border-l border-secondary pl-4 md:pl-6",
                i === 2 && "md:border-l md:border-secondary md:pl-6",
                i > 1 && "mt-8 md:mt-0",
              )}
            >
              <dd className="font-poster text-[40px] leading-none text-primary lg:text-[56px] xl:text-[72px]">{m.value}</dd>
              <dt className="max-w-[16rem] text-sm text-tertiary">{m.label}</dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
