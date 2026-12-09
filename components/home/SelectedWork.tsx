import { ArrowRight } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import Container from "@/components/layout/Container";
import FolderCard from "@/components/ui/FolderCard";
import { findPublicFile } from "@/lib/media";

/**
 * Selected work as folder cards (components/ui/FolderCard) — same folder language and
 * colour ramp as "What I do". Each folder holds a stack of sheets; the front sheet is the cover.
 *
 * Covers: drop `public/work/<slug>.(jpg|jpeg|png|webp|avif)` (slugs below) and they
 * replace the placeholder screens — detected at build time, no code change. App
 * screenshots work best; they're cropped to 4:3 from the top. A project can point at
 * another file instead (`cover`), with its own crop (`position`).
 */

type Project = {
  slug: string;
  tab: string;
  title: string;
  meta: string;
  href: string;
  cover?: { dir: string; name: string; position?: string };
};

const PROJECTS: Project[] = [
  {
    slug: "egw-writings",
    tab: "Faith and publishing",
    title: "EGW Writings",
    meta: "Reading platform · Project Manager",
    href: "/case-studies/egw-writings",
    // Same photo and crop as its card on /case-studies.
    cover: { dir: "case-studies/egw-writings", name: "egwphoto", position: "50% 85%" },
  },
  {
    slug: "webpoint",
    tab: "Software delivery",
    title: "Webpoint Solutions",
    meta: "Enterprise software · USA / UA / NP",
    href: "/work#webpoint",
  },
  {
    slug: "trainingpoint",
    tab: "EdTech",
    title: "Trainingpoint",
    meta: "Education business · Co-founder",
    href: "/case-studies/trainingpoint",
    cover: { dir: "case-studies/trainingpoint", name: "front" },
  },
  {
    slug: "sip-society",
    tab: "Hospitality",
    title: "Sip Society",
    meta: "Coworking café · Founder",
    href: "/work#sip-society",
  },
];

function findCover(p: Project) {
  return p.cover ? findPublicFile(p.cover.dir, p.cover.name) : findPublicFile("work", p.slug);
}

export default function SelectedWork() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="text-h2 text-primary lg:col-span-7">
            Selected <span className="text-accent">work</span>
          </h2>
          <div className="lg:col-span-5">
            <p className="text-body-lg text-pretty text-tertiary">
              A reading platform, software delivery, an education business and a physical space — four very different
              problems, one way of working.
            </p>
            <Button href="/case-studies" size="lg" color="link-gray" iconTrailing={<ArrowRight data-icon />} className="mt-4">
              All case studies
            </Button>
          </div>
        </div>

        {/* Four across on desktop, two by two on tablets. */}
        <ol className="mt-12 grid gap-x-5 gap-y-10 md:mt-16 md:grid-cols-2 lg:grid-cols-4">
          {PROJECTS.map((p, i) => (
            <li key={p.slug}>
              <FolderCard
                index={i}
                total={PROJECTS.length}
                tab={p.tab}
                title={p.title}
                meta={p.meta}
                href={p.href}
                cover={findCover(p)}
                coverPosition={p.cover?.position}
                sizes="(min-width: 1280px) 250px, (min-width: 1024px) 18vw, (min-width: 768px) 40vw, 100vw"
              />
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
