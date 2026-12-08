import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import Container from "@/components/layout/Container";

const PROJECTS = [
  {
    cat: "Enterprise software delivery",
    title: "Webpoint Solutions",
    years: "Software · USA / UA / NP",
    obstacle:
      "Multi-time-zone deliverables suffering from communication drift and irregular release cadence across distributed squads.",
    resolution:
      "Standardised Agile ceremonies, streamlined pre-sales scoping SOPs, and stabilised releases — with zero client churn.",
    href: "/case-studies/webpoint-solutions",
  },
  {
    cat: "EdTech venture building",
    title: "Trainingpoint",
    years: "Education · Co-founder",
    obstacle:
      "University IT education left students with no practical grasp of sprint cycles, Git workflows, or PM systems.",
    resolution:
      "Built an institution running industry-grade bootcamps across multiple cohorts, with direct hiring pipelines into tech companies.",
    href: "/work",
  },
  {
    cat: "Physical spaces & hospitality",
    title: "Sip Society",
    years: "Hospitality · Founder",
    obstacle:
      "Remote workers and creators lacked reliable infrastructure: zero power drops, fast fibre, ergonomic seating, good coffee.",
    resolution:
      "Turned raw real estate into a community workspace with robust operations, inventory management, and cultural programming.",
    href: "/work",
  },
];

export default function SelectedWork() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="text-center">
          <h2 className="font-poster text-[calc((100vw-2rem)/8)] leading-[0.9] text-primary md:text-[calc((100vw-4rem)/14)] xl:text-[86px]">SELECTED WORK</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-pretty text-tertiary">
            Software delivery, an education business, and a physical space — three very different problems, one way of
            working.
          </p>
        </div>

        <ol className="mt-12 border-t border-primary md:mt-16">
          {PROJECTS.map((p, i) => (
            <li key={p.title} className="group relative border-b border-secondary">
              <div className="grid gap-6 py-8 md:py-10 lg:grid-cols-12 lg:gap-10">
                <div className="flex items-start justify-between gap-4 lg:col-span-5 lg:block">
                  <div>
                    <p className="font-mono text-xs text-quaternary">
                      0{i + 1} — {p.cat}
                    </p>
                    <h3 className="mt-3 text-display-sm font-bold tracking-display text-primary md:text-display-lg">
                      <Link
                        href={p.href}
                        className="decoration-brand-500 decoration-[3px] underline-offset-[6px] outline-brand group-hover:underline after:absolute after:inset-0 focus-visible:outline-2"
                      >
                        {p.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm text-tertiary">{p.years}</p>
                  </div>
                  <ArrowUpRight
                    aria-hidden
                    className="size-7 shrink-0 text-fg-quaternary transition duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-fg-brand-primary lg:hidden"
                  />
                </div>

                <dl className="grid gap-6 sm:grid-cols-2 lg:col-span-6">
                  <div>
                    <dt className="text-sm font-semibold text-primary">The problem</dt>
                    <dd className="mt-2 text-md text-tertiary">{p.obstacle}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-primary">What I did</dt>
                    <dd className="mt-2 text-md text-tertiary">{p.resolution}</dd>
                  </div>
                </dl>

                <div className="hidden justify-end lg:col-span-1 lg:flex">
                  <ArrowUpRight
                    aria-hidden
                    className="size-8 text-fg-quaternary transition duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-fg-brand-primary"
                  />
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex justify-center">
          <Button href="/case-studies" size="lg" color="secondary" iconTrailing={<ArrowRight data-icon />}>
            All case studies
          </Button>
        </div>
      </Container>
    </section>
  );
}
