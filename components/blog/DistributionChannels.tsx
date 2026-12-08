import { ArrowUpRight } from "@untitledui/icons";
import Container from "@/components/layout/Container";
import { CHANNELS as SITE_CHANNELS } from "@/lib/site";

const ALL_CHANNELS = [
  {
    name: "LinkedIn",
    freq: "Daily",
    title: "Daily technical execution and hot takes",
    body: "Daily technical execution breakdowns, PM frameworks, client management tactics, and hot takes on agency dynamics and sprint metrics.",
    audience: "4.8K+ tech builders and operators",
    cta: "Follow on LinkedIn",
  },
  {
    name: "YouTube",
    freq: "Weekly",
    title: "Practical teardowns and career coaching",
    body: "Practical teardowns of project architecture, battle-tested Notion setups, system diagrams, and candid student career coaching sessions.",
    audience: "Architecture screencasts and interviews",
    cta: "Watch on YouTube",
  },
  {
    name: "Instagram",
    freq: "Ongoing",
    title: "Builder notes and valley cycling",
    body: "Behind the scenes at Sip Society coworking space, high-altitude cycling routes around the Kathmandu valley, and day-in-the-life building.",
    audience: "Sip Society ops and endurance sport",
    cta: "Follow on Instagram",
  },
];

/** Real URLs come from lib/site; a channel without one isn't shown (no dead links). */
const CHANNELS = ALL_CHANNELS.flatMap((c) => {
  const href = SITE_CHANNELS.find((s) => s.label === c.name)?.href;
  return href ? [{ ...c, href }] : [];
});

export default function DistributionChannels() {
  return (
    <section className="bg-neutral-950 text-white">
      <Container className="py-16 md:py-24">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-5 font-mono text-xs text-neutral-500">Elsewhere</p>
            <h2 className="text-display-md font-bold tracking-display text-balance md:text-display-xl">
              Where else you can find me
            </h2>
          </div>
          <p className="text-lg text-pretty text-neutral-400 lg:col-span-5">
            Daily posts, weekly videos, and behind-the-scenes building.
          </p>
        </div>

        <ul className={`mt-12 grid border-t border-white/20 md:mt-16 ${CHANNELS.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {CHANNELS.map((c, i) => (
            <li
              key={c.name}
              className="flex flex-col border-white/15 py-8 not-first:border-t md:pr-6 md:not-first:border-t-0 md:not-first:border-l md:not-first:pl-6"
            >
              <div className="flex items-baseline justify-between gap-4 font-mono text-xs text-neutral-500">
                <span>0{i + 1}</span>
                <span>{c.freq}</span>
              </div>
              <h3 className="mt-6 text-display-xs font-bold tracking-display">{c.name}</h3>
              <p className="mt-2 text-lg text-white">{c.title}</p>
              <p className="mt-3 text-md text-neutral-400">{c.body}</p>
              <p className="mt-4 text-sm text-neutral-500">{c.audience}</p>
              <div className="mt-auto pt-8">
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-md font-semibold text-white underline decoration-brand-500 decoration-2 underline-offset-4 outline-brand hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  {c.cta}
                  <ArrowUpRight aria-hidden className="size-4 text-neutral-400" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
