import Image from "next/image";
import Container from "@/components/layout/Container";
import { CaseHeader } from "./CaseStudyEntry";

const NOTES = [
  {
    label: "Physical operations & design",
    body: "Oversaw architectural space planning, high-density power grids, acoustic management, and ergonomic furniture layouts engineered specifically for focused technical work.",
  },
  {
    label: "Brand positioning & culture",
    body: "Refused the generic restaurant mold. Positioned Sip Society as Kathmandu's premier node for founders, tech talent, and creative freelancers who value speed, espresso, and silence.",
  },
  {
    label: "Self-sustaining business unit",
    body: "Architected operating manuals (SOPs), supply chain sourcing, staff recruitment, and POS inventory frameworks allowing the space to function autonomously.",
  },
];

const STATS = [
  { label: "Operations", value: "Autonomous", sub: "Full delegation framework & daily SOP execution" },
  { label: "Community", value: "Founders hub", sub: "Recurring home for tech & creative operators" },
];

export default function SipSocietyCase() {
  return (
    <section id="sip-society" className="scroll-mt-20 py-16 md:py-24">
      <Container>
        <CaseHeader
          index="03"
          category="Physical venture"
          scope="Coworking & hospitality"
          client="Sip Society"
          role="Founder / builder / operator · Kathmandu"
        />

        <div className="mt-10 grid grid-cols-1 items-start gap-12 md:mt-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="text-lg text-pretty text-tertiary">
              A physical coworking café and creative sanctuary built for builders, designers, remote engineers, and
              operators in Nepal. I built this venture from an empty shell into a profitable, self-sustaining physical
              destination.
            </p>

            <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
              <span aria-hidden className="size-2 bg-brand-500" />
              Active & profitable
            </p>

            <dl className="mt-8 border-t border-primary">
              {NOTES.map((n) => (
                <div key={n.label} className="border-b border-secondary py-5">
                  <dt className="text-md font-semibold text-primary">{n.label}</dt>
                  <dd className="mt-1.5 text-md text-tertiary">{n.body}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col gap-10 lg:col-span-6">
            <figure>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-neutral-100">
                <Image
                  alt="Coworking café interior with warm concrete, natural oak tables, specialty coffee brewing gear, and minimalist lighting"
                  className="object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnfDhAu3q74Xb-Ywc6xhYC2j4rgoznPTKWnUWzySFnAdJCKMbI95ldpJxcMdiWpRUnOL_Th-8wTOPigqeLsDFXxrDtT_6bkVx81iYJvl4mjiDXaxY7Q8eJx3RCspmXWfQHs3hFLVJe-AtGi8Xc3sWcMplVmdOvUkE4NG6P8wxv7fp7AnchSxa-fiQqsz_CLfOJFszQyCIerN7HH3xQBeWVuB02urjVC-8h6IZP4dObPh9yBlmakryRsg"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <figcaption className="mt-3 font-mono text-xs text-quaternary">Kathmandu space</figcaption>
            </figure>

            <dl className="grid grid-cols-1 border-t border-primary sm:grid-cols-2">
              {STATS.map((s, i) => (
                <div
                  key={s.label}
                  className={`py-5 ${i === 1 ? "border-t border-secondary sm:border-t-0 sm:border-l sm:pl-6" : "sm:pr-6"}`}
                >
                  <dt className="font-mono text-xs text-quaternary">{s.label}</dt>
                  <dd className="mt-3">
                    <span className="block text-display-xs font-bold tracking-display text-primary">{s.value}</span>
                    <span className="mt-2 block text-sm text-tertiary">{s.sub}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
