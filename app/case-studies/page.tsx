import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@untitledui/icons";
import { getAllCaseStudies } from "@/lib/content";
import Container from "@/components/layout/Container";
import SectionHeader from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Structured case studies: the obstacle, the resolution, the receipts.",
};

export default function CaseStudiesPage() {
  const studies = getAllCaseStudies();
  return (
    <main className="w-full bg-primary">
      <section className="pt-10 pb-16 md:pt-16 md:pb-24">
        <Container>
          <SectionHeader
            as="h1"
            title="The work, in detail."
            description="Each entry is a structured case study: the obstacle, the resolution, and the receipts."
          />

          <ol className="mt-12 border-t border-primary md:mt-16">
            {studies.map((s, i) => (
              <li key={s.slug} className="group relative border-b border-secondary">
                <article className="py-8 md:py-10">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <p className="font-mono text-xs text-quaternary">
                        {String(i + 1).padStart(2, "0")} — {s.year} · {s.status}
                      </p>
                      <h2 className="mt-3 max-w-4xl text-display-xs font-bold tracking-display text-balance text-primary md:text-display-md">
                        <Link
                          href={`/case-studies/${s.slug}`}
                          className="decoration-brand-500 decoration-[3px] underline-offset-[6px] outline-brand group-hover:underline after:absolute after:inset-0 focus-visible:outline-2"
                        >
                          {s.title}
                        </Link>
                      </h2>
                    </div>
                    <ArrowUpRight
                      aria-hidden
                      className="size-7 shrink-0 text-fg-quaternary transition duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-fg-brand-primary md:size-8"
                    />
                  </div>

                  <dl className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <dt className="font-mono text-xs text-quaternary">Client</dt>
                      <dd className="mt-2 text-md text-primary">{s.client}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs text-quaternary">Role</dt>
                      <dd className="mt-2 text-md text-primary">{s.role}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-semibold text-primary">The obstacle</dt>
                      <dd className="mt-2 text-md text-tertiary">{s.obstacle}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-semibold text-primary">The resolution</dt>
                      <dd className="mt-2 text-md text-tertiary">{s.resolution}</dd>
                    </div>
                  </dl>
                </article>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </main>
  );
}
