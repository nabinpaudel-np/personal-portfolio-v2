import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@untitledui/icons";
import Container from "@/components/layout/Container";
import CareerTimeline from "@/components/home/CareerTimeline";
import FinalCTA from "@/components/home/FinalCTA";
import DocStory from "@/components/about/DocStory";
import LifeGallery from "@/components/about/LifeGallery";
import { CAPABILITIES } from "@/lib/profile";
import { FEATURES } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Technical Project Manager, builder, entrepreneur and educator from Kathmandu — the path from PM intern to software delivery lead, venture builder, and teacher.",
};

const FACTS = [
  { dt: "Based in", dd: "Kathmandu, Nepal" },
  { dt: "Experience", dd: "5+ years in project & product management" },
  { dt: "Teams", dd: "Distributed — USA · UA · BR · NP" },
  { dt: "Ventures", dd: "Software, education, hospitality" },
];

const VENTURES = [
  { name: "Webpoint Solutions", role: "Intern → Senior PM & department lead", kind: "Software delivery", href: "/work#webpoint" },
  { name: "Trainingpoint", role: "Co-founder & operator", kind: "Education", href: "/work#trainingpoint" },
  { name: "Sip Society", role: "Founder & builder", kind: "Coworking café", href: "/work#sip-society" },
  ...(FEATURES.findMeUniversity
    ? [{ name: "Find Me University", role: "Product lead", kind: "EdTech", href: "/work#findme-uni" }]
    : []),
];

const TEACHING = [
  { value: "04", label: "PM internship batches trained and placed" },
  { value: "03", label: "PM cohorts taught at Trainingpoint" },
  { value: "02", label: "Pearson UK-aligned cohorts at Kingsway Academy" },
  { value: "1:1", label: "Ongoing mentoring for junior PMs, QA engineers and founders" },
];

const sectionTitle = "text-h2 text-primary";

export default function AboutPage() {
  return (
    <main>
      {/* Intro */}
      <section className="pt-10 md:pt-16">
        <Container>
          <p className="font-mono text-meta text-quaternary">About</p>
          <h1 className="mt-6 text-hero text-primary">
            <span className="block font-semibold text-tertiary">Hi, I&apos;m Nabin.</span>
            <span className="mt-1 block font-poster">I make things happen.</span>
          </h1>
          <p className="mt-8 max-w-[65ch] text-body-lg text-pretty text-secondary">
            I&apos;m a Technical Project Manager, builder, entrepreneur and educator. I work across technology, business,
            and execution — and I&apos;m happiest when a messy problem turns into something that ships.
          </p>

          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-primary pt-5 md:mt-16 md:grid-cols-4">
            {FACTS.map((f) => (
              <div key={f.dt}>
                <dt className="font-mono text-meta text-quaternary">{f.dt}</dt>
                <dd className="mt-2 text-body text-primary">{f.dd}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <figure className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-secondary lg:sticky lg:top-24">
              <Image
                src="/NabinPaudel.jpg"
                alt="Nabin Paudel at a conference in Kathmandu"
                fill
                sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[50%_22%]"
              />
            </div>
          </figure>

          {/* min-w-0: let the clipped toolbar shrink instead of widening the column. */}
          <div className="min-w-0 lg:col-span-7">
            <DocStory />
          </div>
        </Container>
      </section>

      {/* What I do */}
      <section className="py-16 md:py-24">
        <Container>
          <h2 className={sectionTitle}>What I do</h2>
          <ol className="mt-10 border-t border-primary md:mt-14">
            {CAPABILITIES.map((c, i) => (
              <li key={c.title} className="grid gap-3 border-b border-secondary py-8 md:grid-cols-12 md:gap-6">
                <span className="font-mono text-meta text-quaternary md:col-span-1 md:pt-2">0{i + 1}</span>
                <h3 className="text-h3 text-primary md:col-span-4">{c.title}</h3>
                <div className="md:col-span-6 md:col-start-7">
                  <p className="text-body text-tertiary">{c.body}</p>
                  <p className="mt-3 text-meta text-quaternary">{c.tags.join(" · ")}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Ventures */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className={sectionTitle}>Things I&apos;ve built</h2>
            <Link
              href="/work"
              className="inline-flex items-center gap-1 text-ui text-primary underline decoration-border-primary underline-offset-4 outline-brand hover:decoration-fg-primary focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Full work history
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
          <ul className="mt-10 border-t border-primary md:mt-14">
            {VENTURES.map((v) => (
              <li key={v.name} className="group relative border-b border-secondary">
                <div className="grid items-baseline gap-2 py-6 md:grid-cols-12 md:gap-6 md:py-8">
                  <h3 className="text-h3 text-primary md:col-span-5">
                    <Link
                      href={v.href}
                      className="decoration-accent decoration-[3px] underline-offset-[6px] outline-brand group-hover:underline after:absolute after:inset-0 focus-visible:outline-2"
                    >
                      {v.name}
                    </Link>
                  </h3>
                  <p className="text-body text-secondary md:col-span-4">{v.role}</p>
                  <p className="flex items-center justify-between text-body text-tertiary md:col-span-3">
                    {v.kind}
                    <ArrowUpRight
                      aria-hidden
                      className="size-6 text-fg-quaternary transition duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-fg-brand-primary"
                    />
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Teaching */}
      <section className="bg-secondary">
        <Container className="py-16 md:py-24">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="text-h2 lg:col-span-7">
              I&apos;ve spent a lot of time helping other people get started.
            </h2>
            <p className="text-body-lg text-pretty text-tertiary lg:col-span-5">
              Internship tracks, PM cohorts, accredited courses and one-on-one mentoring — taking people with zero commercial
              experience and coaching them into working software delivery professionals.
            </p>
          </div>
          <dl className="mt-12 grid grid-cols-2 border-t border-primary md:mt-16 lg:grid-cols-4">
            {TEACHING.map((t, i) => (
              <div
                key={t.label}
                className={`flex flex-col gap-6 pt-6 pr-4 ${i % 2 === 1 ? "border-l border-secondary pl-4 md:pl-6" : ""} ${i === 2 ? "lg:border-l lg:border-secondary lg:pl-6" : ""} ${i > 1 ? "mt-8 lg:mt-0" : ""}`}
              >
                <dd className="font-display text-h2 tabular-nums text-accent">{t.value}</dd>
                <dt className="max-w-[15rem] text-meta text-secondary">{t.label}</dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Education */}
      <section className="pt-16 md:pt-24">
        <Container>
          <div className="grid gap-4 border-t border-primary pt-6 md:grid-cols-12 md:gap-6">
            <h2 className="font-mono text-meta text-quaternary md:col-span-3 md:pt-1.5">Education</h2>
            <div className="md:col-span-6">
              <p className="font-display text-h3 text-primary">
                BTEC Level 3 Extended Diploma in Information Technology
              </p>
              <p className="mt-1 text-body text-tertiary">Pearson UK · Accredited</p>
            </div>
            <dl className="flex gap-10 md:col-span-3 md:justify-end">
              <div>
                <dt className="font-mono text-meta text-quaternary">Completed</dt>
                <dd className="mt-1 text-body font-semibold text-primary">2023</dd>
              </div>
              <div>
                <dt className="font-mono text-meta text-quaternary">Result</dt>
                <dd className="mt-1 text-body font-semibold text-primary">D*DD</dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      <CareerTimeline />
      <LifeGallery />
      <FinalCTA />
    </main>
  );
}
