import { ArrowDown } from "@untitledui/icons";
import Container from "@/components/layout/Container";
import SectionHeader from "@/components/ui/SectionHeader";

const INDEX = [
  { num: "01", label: "Webpoint", href: "#webpoint" },
  { num: "02", label: "Trainingpoint", href: "#trainingpoint" },
  { num: "03", label: "Sip Society", href: "#sip-society" },
  { num: "04", label: "Find Me University", href: "#findme-uni" },
];

const META = [
  { dt: "Experience", dd: "5+ years operational delivery" },
  { dt: "Teams", dd: "Distributed (USA · UA · BR · NP)" },
  { dt: "Ventures", dd: "Education, hospitality, product" },
];

export default function WorkHero() {
  return (
    <section className="pt-10 pb-8 md:pt-16 md:pb-12">
      <Container>
        <SectionHeader
          as="h1"
          eyebrow="Work"
          title="The work I've done."
          description="The short version is complicated. Here's the longer one."
        />

        <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-primary pt-5 sm:grid-cols-3 md:mt-16">
          {META.map((m) => (
            <div key={m.dt}>
              <dt className="font-mono text-xs text-quaternary">{m.dt}</dt>
              <dd className="mt-2 text-md text-primary">{m.dd}</dd>
            </div>
          ))}
        </dl>

        <nav aria-label="Case studies" className="mt-12 md:mt-16">
          <ul className="grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
            {INDEX.map((i) => (
              <li key={i.num}>
                <a
                  href={i.href}
                  className="group flex items-center justify-between gap-4 border-t border-primary py-4 text-md font-semibold text-primary outline-brand focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-normal text-quaternary">{i.num}</span>
                    <span className="decoration-brand-500 decoration-2 underline-offset-4 group-hover:underline">{i.label}</span>
                  </span>
                  <ArrowDown
                    aria-hidden
                    className="size-4 text-fg-quaternary transition duration-200 group-hover:translate-y-0.5 group-hover:text-fg-brand-primary"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
