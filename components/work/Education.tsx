import Container from "@/components/layout/Container";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Education() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <SectionHeader eyebrow="Credentials" title="Formal education" />

        <div className="mt-10 grid gap-6 border-t border-primary pt-6 md:mt-14 md:grid-cols-12">
          <div className="md:col-span-8">
            <h3 className="text-h3 text-primary">Pearson UK</h3>
            <p className="mt-2 max-w-[65ch] text-body-lg text-tertiary">BTEC Level 3 Extended Diploma in Information Technology (IT)</p>
            <p className="mt-3 font-mono text-meta text-quaternary">Accredited</p>
          </div>
          <dl className="flex gap-10 md:col-span-4 md:justify-end">
            <div>
              <dt className="font-mono text-meta text-quaternary">Completed</dt>
              <dd className="mt-2 font-display text-h4 text-primary">2023</dd>
            </div>
            <div>
              <dt className="font-mono text-meta text-quaternary">Result</dt>
              <dd className="mt-2 inline-flex items-center gap-2 font-display text-h4 text-primary">
                <span aria-hidden className="size-2 bg-accent" />
                D*DD
              </dd>
            </div>
          </dl>
        </div>
      </Container>
    </section>
  );
}
