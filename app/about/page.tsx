import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@untitledui/icons";
import Container from "@/components/layout/Container";
import CareerTimeline from "@/components/home/CareerTimeline";
import FinalCTA from "@/components/home/FinalCTA";
import { CAPABILITIES } from "@/lib/profile";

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
  { name: "Find Me University", role: "Product lead", kind: "EdTech", href: "/work#findme-uni" },
];

const TEACHING = [
  { value: "04", label: "PM internship batches trained and placed" },
  { value: "03", label: "PM cohorts taught at Trainingpoint" },
  { value: "02", label: "Pearson UK-aligned cohorts at Kingsway Academy" },
  { value: "1:1", label: "Ongoing mentoring for junior PMs, QA engineers and founders" },
];

const sectionTitle = "text-display-md font-bold tracking-display text-primary md:text-display-xl";

export default function AboutPage() {
  return (
    <main>
      {/* Intro */}
      <section className="pt-10 md:pt-16">
        <Container>
          <p className="font-mono text-xs text-quaternary">About</p>
          <h1 className="mt-6 text-[44px] leading-[1.02] tracking-display text-primary sm:text-[64px] xl:text-[80px]">
            <span className="block font-light">Hi, I&apos;m Nabin.</span>
            <span className="mt-1 block font-poster">I make things happen.</span>
          </h1>
          <p className="mt-8 max-w-3xl text-xl font-medium text-pretty text-secondary md:text-2xl">
            I&apos;m a Technical Project Manager, builder, entrepreneur and educator. I work across technology, business,
            and execution — and I&apos;m happiest when a messy problem turns into something that ships.
          </p>

          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-primary pt-5 md:mt-16 md:grid-cols-4">
            {FACTS.map((f) => (
              <div key={f.dt}>
                <dt className="font-mono text-xs text-quaternary">{f.dt}</dt>
                <dd className="mt-2 text-md text-primary">{f.dd}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <figure className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-neutral-100 lg:sticky lg:top-24">
              <Image
                src="/NabinPaudel.jpg"
                alt="Nabin Paudel at a conference in Kathmandu"
                fill
                sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[50%_22%]"
              />
            </div>
          </figure>

          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="font-mono text-xs text-quaternary">The longer version</h2>
            <div className="mt-6 space-y-6 text-lg text-pretty text-tertiary md:text-xl md:leading-8">
              <p>
                <span className="font-semibold text-primary">I started as a project management intern</span> at Webpoint
                Solutions and grew into leading software delivery for international clients — distributed engineering and QA
                teams across the USA, Ukraine, Brazil and Nepal. I wrote the PM playbook, ran the sprint rituals, scoped the
                statements of work, and onboarded the next PM interns.
              </p>
              <p>
                <span className="font-semibold text-primary">Along the way I kept starting things.</span> I co-founded
                Trainingpoint, an education business running practical tech bootcamps, and taught three PM cohorts myself. I
                built Sip Society, a coworking café in Kathmandu for founders, engineers and creatives. And I led product on
                Find Me University, an EdTech product that helps students cut through the noise of studying abroad.
              </p>
              <p>
                <span className="font-semibold text-primary">I write code</span> and understand how modern software is put
                together — enough to speak the language, review the PRs, build with AI, and keep a team honest. I&apos;ve also
                worked the commercial side: paid acquisition, funnels, and the unit economics that keep a business alive.
              </p>
              <p>
                <span className="font-semibold text-primary">I think most PM education is too theoretical.</span> So I put
                people in front of real backlogs, real clients and real engineering trade-offs, and help them do useful work
                from day one.
              </p>
            </div>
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
                <span className="font-mono text-xs text-quaternary md:col-span-1 md:pt-2">0{i + 1}</span>
                <h3 className="text-2xl font-semibold tracking-display text-primary md:col-span-4">{c.title}</h3>
                <div className="md:col-span-6 md:col-start-7">
                  <p className="text-lg text-tertiary">{c.body}</p>
                  <p className="mt-3 text-sm text-quaternary">{c.tags.join(" · ")}</p>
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
              className="inline-flex items-center gap-1 text-md font-semibold text-primary underline decoration-neutral-300 underline-offset-4 outline-brand hover:decoration-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Full work history
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
          <ul className="mt-10 border-t border-primary md:mt-14">
            {VENTURES.map((v) => (
              <li key={v.name} className="group relative border-b border-secondary">
                <div className="grid items-baseline gap-2 py-6 md:grid-cols-12 md:gap-6 md:py-8">
                  <h3 className="text-display-xs font-bold tracking-display text-primary md:col-span-5 md:text-display-sm">
                    <Link
                      href={v.href}
                      className="decoration-brand-500 decoration-[3px] underline-offset-[6px] outline-brand group-hover:underline after:absolute after:inset-0 focus-visible:outline-2"
                    >
                      {v.name}
                    </Link>
                  </h3>
                  <p className="text-md text-secondary md:col-span-4">{v.role}</p>
                  <p className="flex items-center justify-between text-md text-tertiary md:col-span-3">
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
      <section className="bg-neutral-950 text-white">
        <Container className="py-16 md:py-24">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="text-display-md font-bold tracking-display md:text-display-xl lg:col-span-7">
              I&apos;ve spent a lot of time helping other people get started.
            </h2>
            <p className="text-lg text-pretty text-neutral-400 lg:col-span-5">
              Internship tracks, PM cohorts, accredited courses and one-on-one mentoring — taking people with zero commercial
              experience and coaching them into working software delivery professionals.
            </p>
          </div>
          <dl className="mt-12 grid grid-cols-2 border-t border-white/20 md:mt-16 lg:grid-cols-4">
            {TEACHING.map((t, i) => (
              <div
                key={t.label}
                className={`flex flex-col gap-6 pt-6 pr-4 ${i % 2 === 1 ? "border-l border-white/15 pl-4 md:pl-6" : ""} ${i === 2 ? "lg:border-l lg:border-white/15 lg:pl-6" : ""} ${i > 1 ? "mt-8 lg:mt-0" : ""}`}
              >
                <dd className="font-poster text-[56px] leading-none text-brand-500 md:text-[72px]">{t.value}</dd>
                <dt className="max-w-[15rem] text-sm text-neutral-300">{t.label}</dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Education */}
      <section className="pt-16 md:pt-24">
        <Container>
          <div className="grid gap-4 border-t border-primary pt-6 md:grid-cols-12 md:gap-6">
            <h2 className="font-mono text-xs text-quaternary md:col-span-3 md:pt-1.5">Education</h2>
            <div className="md:col-span-6">
              <p className="text-2xl font-semibold tracking-display text-primary">
                BTEC Level 3 Extended Diploma in Information Technology
              </p>
              <p className="mt-1 text-md text-tertiary">Pearson UK · Accredited</p>
            </div>
            <dl className="flex gap-10 md:col-span-3 md:justify-end">
              <div>
                <dt className="font-mono text-xs text-quaternary">Completed</dt>
                <dd className="mt-1 text-md font-semibold text-primary">2023</dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-quaternary">Result</dt>
                <dd className="mt-1 text-md font-semibold text-primary">D*DD</dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      <CareerTimeline />
      <FinalCTA />
    </main>
  );
}
