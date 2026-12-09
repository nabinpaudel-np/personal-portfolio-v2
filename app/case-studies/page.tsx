import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAllCaseStudies } from "@/lib/content";
import { resolveAsset } from "@/components/case-study/assets";
import Container from "@/components/layout/Container";
import FolderCard from "@/components/ui/FolderCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { FEATURES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Structured case studies: the obstacle, the resolution, the receipts.",
};

export default function CaseStudiesPage() {
  if (!FEATURES.caseStudies) redirect("/work");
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

          {/* Folder cards, two to a row. Tab: industry (or the first tag). Cover: the study's `cover` image, cropped at `coverPosition`. */}
          {/* Capped at 1024px on large screens, so each card is about 500px wide rather than the full half. */}
          <ol className="mt-12 grid gap-x-6 gap-y-12 md:mt-16 md:grid-cols-2 lg:max-w-5xl">
            {studies.map((s, i) => (
              <li key={s.slug}>
                <FolderCard
                  index={i}
                  total={studies.length}
                  tab={s.industry || s.tags[0] || "Case study"}
                  title={s.title}
                  meta={s.role}
                  href={`/case-studies/${s.slug}`}
                  cover={s.cover ? resolveAsset(s.slug, s.cover).url : null}
                  coverPosition={s.coverPosition || undefined}
                  sizes="(min-width: 1024px) 460px, (min-width: 768px) 45vw, 100vw"
                  titleAs="h2"
                />
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </main>
  );
}
