import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@untitledui/icons";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Button } from "@/components/base/buttons/button";
import { resolveAsset } from "@/components/case-study/assets";
import { makeCaseStudyComponents, renderAccent } from "@/components/case-study";
import Container from "@/components/layout/Container";
import { mdxOptions } from "@/components/mdx";
import { getAllCaseStudies, getCaseStudyBySlug, type CaseStudyMeta } from "@/lib/content";
import { FEATURES } from "@/lib/site";

/**
 * A case study: headline and project overview, the facts, then the markdown body built
 * from case-study blocks (components/case-study). Authoring guide: docs/case-studies.md.
 */

// While case studies are switched off (FEATURES in lib/site.ts), nothing is prebuilt and every study redirects to /work.
export async function generateStaticParams() {
  if (!FEATURES.caseStudies) return [];
  return getAllCaseStudies().map((s) => ({ slug: s.slug }));
}

function describe(m: CaseStudyMeta) {
  return m.summary || [m.obstacle, m.resolution].filter(Boolean).join(" → ");
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params;
  const study = FEATURES.caseStudies ? getCaseStudyBySlug(slug) : null;
  if (!study) return {};
  const m = study.meta;
  const cover = m.cover ? resolveAsset(slug, m.cover).url : null;
  // A page's openGraph replaces the site's: without a cover, keep the site's share image (app/opengraph-image.jpg).
  const siteImages = (await parent).openGraph?.images ?? [];
  return {
    title: m.title,
    description: describe(m),
    openGraph: {
      title: m.title,
      description: describe(m),
      type: "article",
      tags: m.tags,
      images: cover ? [cover] : siteImages,
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  if (!FEATURES.caseStudies) redirect("/work");
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();
  const m = study.meta;

  // A study's own `facts:` list wins; otherwise the standard fields, skipping empty ones.
  const facts = m.facts.length
    ? m.facts.map((f) => ({ dt: f.label, dd: f.value }))
    : [
        { dt: "Client", dd: m.client },
        { dt: "Industry", dd: m.industry },
        { dt: "Role", dd: m.role },
        { dt: "Platforms", dd: m.platforms },
        { dt: "Scope", dd: m.scope },
        { dt: "Year", dd: m.year },
      ].filter((f) => f.dd);

  const all = getAllCaseStudies();
  const at = all.findIndex((s) => s.slug === slug);
  const next = all.length > 1 ? all[(at + 1) % all.length] : null;

  return (
    <main className="w-full bg-primary">
      <section className="pt-10 pb-12 md:pt-16 md:pb-16">
        <Container>
          <Button href="/case-studies" size="md" color="link-gray" iconLeading={<ArrowLeft data-icon />}>
            All case studies
          </Button>

          <div className="mt-10 grid gap-x-6 gap-y-8 md:mt-14 lg:grid-cols-12">
            <h1
              className={
                m.summary
                  ? "text-hero text-balance text-primary lg:col-span-7"
                  : "text-hero text-balance text-primary lg:col-span-10"
              }
            >
              {renderAccent(m.headline)}
            </h1>
            {m.summary && (
              <div className="lg:col-span-4 lg:col-start-9 lg:pt-2">
                <p className="font-mono text-meta text-quaternary">Project overview</p>
                <p className="mt-4 text-body-lg max-w-[65ch] text-pretty text-tertiary">{m.summary}</p>
              </div>
            )}
          </div>

          {facts.length > 0 && (
            <dl className="mt-12 grid grid-cols-1 gap-x-6 gap-y-6 border-t border-primary pt-5 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
              {facts.map((f) => (
                <div key={f.dt}>
                  <dt className="font-mono text-meta text-quaternary">{f.dt}</dt>
                  <dd className="mt-2 text-body text-primary">{f.dd}</dd>
                </div>
              ))}
            </dl>
          )}

          {/* Older studies: the obstacle / resolution pair in place of a project overview. */}
          {!m.summary && m.obstacle && m.resolution && (
            <div className="mt-12 grid gap-x-6 gap-y-8 border-t border-secondary pt-8 md:mt-16 md:grid-cols-2">
              <div>
                <h2 className="text-h4 text-primary">The obstacle</h2>
                <p className="mt-3 text-body-lg max-w-[65ch] text-pretty text-secondary">{m.obstacle}</p>
              </div>
              <div className="md:border-l md:border-secondary md:pl-6">
                <h2 className="text-h4 text-primary">The resolution</h2>
                <p className="mt-3 text-body-lg max-w-[65ch] text-pretty text-secondary">{m.resolution}</p>
              </div>
            </div>
          )}
        </Container>
      </section>

      <section className="pb-16 md:pb-24">
        {/* Base size for plain markdown; a ### label sits tight on what follows it. */}
        <Container className="text-body-lg text-tertiary [&_h3+*]:mt-2 [&>:first-child]:mt-0">
          <MDXRemote source={study.content} components={makeCaseStudyComponents(slug)} options={mdxOptions} />
        </Container>
      </section>

      <section className="pb-16 md:pb-24">
        <Container>
          <div className="border-t border-primary pt-6">
            <p className="font-mono text-meta text-quaternary">Keep exploring</p>
            <div className="mt-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
              {next ? (
                <Link
                  href={`/case-studies/${next.slug}`}
                  className="group flex max-w-3xl items-start gap-4 outline-brand focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <span>
                    <span className="block text-ui text-tertiary">Next case study</span>
                    <span className="mt-2 block font-display text-h2 text-balance text-primary decoration-accent decoration-2 underline-offset-[6px] group-hover:underline">
                      {next.title}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="mt-8 size-7 shrink-0 text-fg-quaternary transition duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-fg-brand-primary md:mt-9 md:size-8"
                  />
                </Link>
              ) : (
                <span />
              )}
              <Button href="/case-studies" size="lg" color="link-gray" iconTrailing={<ArrowRight data-icon />}>
                All case studies
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
