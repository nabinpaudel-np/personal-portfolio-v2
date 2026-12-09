import { ArrowDown } from "@untitledui/icons";
import Container from "@/components/layout/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { FEATURES } from "@/lib/site";
import { cx } from "@/utils/cx";

const INDEX = [
  { label: "Webpoint", href: "#webpoint" },
  { label: "Trainingpoint", href: "#trainingpoint" },
  { label: "Sip Society", href: "#sip-society" },
  ...(FEATURES.findMeUniversity ? [{ label: "Find Me University", href: "#findme-uni" }] : []),
].map((entry, i) => ({ ...entry, num: String(i + 1).padStart(2, "0") }));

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
              <dt className="font-mono text-meta text-quaternary">{m.dt}</dt>
              <dd className="mt-2 text-body text-primary">{m.dd}</dd>
            </div>
          ))}
        </dl>

        <nav aria-label="Case studies" className="mt-12 md:mt-16">
          <ul className={cx("grid grid-cols-1 gap-x-6 sm:grid-cols-2", INDEX.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4")}>
            {INDEX.map((i) => (
              <li key={i.num}>
                <a
                  href={i.href}
                  className="group flex items-center justify-between gap-4 border-t border-primary py-4 text-ui text-primary outline-brand focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-meta text-quaternary">{i.num}</span>
                    <span className="decoration-accent decoration-2 underline-offset-4 group-hover:underline">{i.label}</span>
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
