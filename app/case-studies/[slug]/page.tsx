import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllCaseStudies, getCaseStudyBySlug } from "@/lib/content";
import { mdxComponents, mdxOptions } from "@/components/mdx";
import Container from "@/components/layout/Container";

export async function generateStaticParams() {
  return getAllCaseStudies().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return {};
  const m = study.meta;
  return {
    title: m.title,
    description: `${m.obstacle} → ${m.resolution}`,
    openGraph: {
      title: m.title,
      description: `${m.obstacle} → ${m.resolution}`,
      type: "article",
      tags: m.tags,
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();
  const m = study.meta;

  const facts = [
    { dt: "Client", dd: m.client },
    { dt: "Role", dd: m.role },
    { dt: "Scope", dd: m.scope },
    ...(m.tags.length > 0 ? [{ dt: "Focus", dd: m.tags.join(" · ") }] : []),
  ];

  return (
    <main className="w-full bg-primary">
      <section className="pt-10 pb-12 md:pt-16 md:pb-16">
        <Container>
          <Button href="/case-studies" size="md" color="link-gray" iconLeading={<ArrowLeft data-icon />}>
            All case studies
          </Button>
          <p className="mt-10 font-mono text-xs text-quaternary">
            {m.year} · {m.status}
          </p>
          <h1 className="mt-5 max-w-5xl text-[40px] leading-[1.02] font-bold tracking-display text-balance text-primary sm:text-[56px] xl:text-[64px]">
            {m.title}
          </h1>

          <dl className="mt-10 grid grid-cols-1 gap-x-6 gap-y-6 border-t border-primary pt-5 sm:grid-cols-2 md:mt-12 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.dt}>
                <dt className="font-mono text-xs text-quaternary">{f.dt}</dt>
                <dd className="mt-2 text-md text-primary">{f.dd}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-12 grid gap-x-6 gap-y-8 border-t border-secondary pt-8 md:mt-16 md:grid-cols-2">
            <div>
              <h2 className="text-sm font-semibold text-primary">The obstacle</h2>
              <p className="mt-3 text-xl text-pretty text-secondary">{m.obstacle}</p>
            </div>
            <div className="md:border-l md:border-secondary md:pl-6">
              <h2 className="text-sm font-semibold text-primary">The resolution</h2>
              <p className="mt-3 text-xl text-pretty text-secondary">{m.resolution}</p>
            </div>
          </div>

          {m.coverImage && (
            <div className="relative mt-12 aspect-[16/9] overflow-hidden rounded-3xl bg-neutral-100 md:mt-16">
              <Image src={m.coverImage} alt="" fill priority sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover" />
            </div>
          )}
        </Container>
      </section>

      <section className="pb-16 md:pb-24">
        <Container className="lg:grid lg:grid-cols-12 lg:gap-x-6">
          <div className="prose max-w-3xl min-w-0 md:prose-lg lg:col-span-7 lg:col-start-4">
            <MDXRemote source={study.content} components={mdxComponents} options={mdxOptions} />
          </div>
        </Container>
      </section>
    </main>
  );
}
