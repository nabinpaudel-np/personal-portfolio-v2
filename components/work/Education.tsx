import Container from "@/components/layout/Container";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Education() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <SectionHeader eyebrow="Credentials" title="Formal education" />

        <div className="mt-10 grid gap-6 border-t border-primary pt-6 md:mt-14 md:grid-cols-12">
          <div className="md:col-span-8">
            <h3 className="text-display-xs font-bold tracking-display text-primary">Pearson UK</h3>
            <p className="mt-2 text-lg text-tertiary">BTEC Level 3 Extended Diploma in Information Technology (IT)</p>
            <p className="mt-3 font-mono text-xs text-quaternary">Accredited</p>
          </div>
          <dl className="flex gap-10 md:col-span-4 md:justify-end">
            <div>
              <dt className="font-mono text-xs text-quaternary">Completed</dt>
              <dd className="mt-2 text-lg font-semibold text-primary">2023</dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-quaternary">Result</dt>
              <dd className="mt-2 inline-flex items-center gap-2 text-lg font-semibold text-primary">
                <span aria-hidden className="size-2 bg-brand-500" />
                D*DD
              </dd>
            </div>
          </dl>
        </div>
      </Container>
    </section>
  );
}
