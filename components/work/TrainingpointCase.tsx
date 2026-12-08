import Image from "next/image";
import Container from "@/components/layout/Container";
import { CaseHeader } from "./CaseStudyEntry";

const PILLARS = [
  {
    num: "Pillar 01",
    title: "Marketing & paid acquisition",
    body: "Designed end-to-end user acquisition funnels across Meta Ads, Google search campaigns, localized organic content, and conversion-focused landing pages.",
    foot: "Channels: Meta Ads · SEO · Content",
  },
  {
    num: "Pillar 02",
    title: "Sales & admissions",
    body: "Managed the full conversion pipeline from raw lead qualification to student intake interviews, corporate B2B sponsorship packages, and student enrollments.",
    foot: "Focus: Lead qualification · Conversion pipeline",
  },
  {
    num: "Pillar 03",
    title: "Academic curriculum & teaching",
    body: "Wrote practical, zero-fluff Project Management courseware. Personally instructed 3 cohorts, transforming beginners into deployment-capable tech operators.",
    foot: "Output: 3 PM cohorts graduated",
  },
  {
    num: "Pillar 04",
    title: "Day-to-day operations",
    body: "Handled vendor leases, instructor scheduling, hardware procurement, cash-flow balance, and operational contingency management.",
    foot: "Engine: Unit economics · P&L health",
  },
];

export default function TrainingpointCase() {
  return (
    <section id="trainingpoint" className="scroll-mt-20 py-16 md:py-24">
      <Container>
        <CaseHeader
          index="02"
          category="Business venture"
          scope="Education & upskilling"
          client="Trainingpoint"
          role="Co-founder & operator"
        />

        <div className="mt-10 grid grid-cols-1 gap-12 md:mt-14 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-8 lg:col-span-5">
            <p className="text-lg text-pretty text-tertiary">
              Built and operated an education and technology training enterprise from ground zero. Rather than staying
              insulated within one functional box, the role required architecting the commercial engine, designing
              curricula, closing cohorts, and managing day-to-day unit economics.
            </p>

            <figure className="bg-neutral-950 p-6 text-white md:p-8">
              <figcaption className="font-mono text-xs text-brand-500">Co-founder principle</figcaption>
              <blockquote className="mt-4 text-lg text-pretty md:text-xl">
                &ldquo;When you build a business, you don&apos;t pick one task. You build the course, write the ad copy,
                sell the seats, setup the desks, and deliver the lectures.&rdquo;
              </blockquote>
            </figure>

            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-3xl bg-neutral-100">
              <Image
                alt="Close-up of a classroom discussion led by an instructor with notes and an architectural diagram on screen"
                className="object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjDRCw6g4AuQUbUpYuCkK4K3nXnY8vw3h2HwTmHFk5h4tzSXaSo5z_oHUkZkkgv8NJyA2wlpkW8AxFrdN2_4QHDI2Bt-X67DJ5rfJOdT_WrLJyhKg1XsZ5nmssKAWJXBFVrA0HnBhf7B9ibJEgZ1xsHJ49_LU6CP75EuLPgzlIu7cw13DVK6Ser8TrvTFfiSWtfQ0Ontn7RAUGs487YE6DcJAGTMJ_MJOJf2aBd9f46kkQOm7foZGD1g"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>

          <ul className="grid grid-cols-1 self-start border-t border-primary sm:grid-cols-2 lg:col-span-7">
            {PILLARS.map(({ num, title, body, foot }, i) => (
              <li
                key={num}
                className={`flex flex-col justify-between border-b border-secondary py-6 ${i % 2 === 1 ? "sm:border-l sm:pl-6" : "sm:pr-6"}`}
              >
                <div>
                  <span className="font-mono text-xs text-quaternary">{num}</span>
                  <h3 className="mt-3 text-xl font-semibold tracking-display text-primary">{title}</h3>
                  <p className="mt-2 text-md text-tertiary">{body}</p>
                </div>
                <p className="mt-5 text-sm text-quaternary">{foot}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
