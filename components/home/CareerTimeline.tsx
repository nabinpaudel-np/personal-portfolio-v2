import Link from "next/link";
import { ArrowUpRight } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import Container from "@/components/layout/Container";
import { MILESTONES } from "@/lib/profile";
import { cx } from "@/utils/cx";

/**
 * "How I got here" as a vertical timeline, oldest → today. The heading stays put on large
 * screens while the steps run down an aqua rail. The rail fills as you scroll and each marker
 * lights up when the fill reaches it (CSS scroll-driven animation, styles/globals.css →
 * .timeline-*); without support, or with reduced motion, it's simply full. Each step links to
 * the related work. A step's label is its `when` (lib/profile.ts) if set, else its number.
 */
export default function CareerTimeline({ viewAllHref }: { viewAllHref?: string }) {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="grid gap-12 md:gap-16 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="text-h2 text-primary">
                How I got here.
              </h2>
              <p className="mt-5 max-w-md text-body-lg text-pretty text-tertiary">
                A career that started with a project management internship and turned into cross-border technical
                leadership, venture building, and education.
              </p>
              {viewAllHref && (
                <Button href={viewAllHref} size="md" color="brand" iconTrailing={<ArrowUpRight data-icon />} className="mt-8">
                  View all
                </Button>
              )}
            </div>
          </div>

          <ol className="relative lg:col-span-7 lg:col-start-6">
            {/* The rail: a grey track with the aqua fill inside, fading out below "Today" (the story goes on). */}
            <span
              aria-hidden
              className="timeline-rail absolute top-2 bottom-0 left-[5px] w-0.5 rounded-full bg-quaternary [mask-image:linear-gradient(to_bottom,black_calc(100%-6rem),transparent)]"
            >
              <span className="timeline-fill absolute inset-0 rounded-full bg-accent" />
            </span>

            {MILESTONES.map((m, i) => (
              <li key={m.title} aria-current={m.now ? "step" : undefined} className="pb-12 last:pb-0 md:pb-16">
                <Link
                  href={m.href}
                  className="group grid grid-cols-[0.75rem_minmax(0,1fr)] gap-x-6 outline-brand focus-visible:outline-2 focus-visible:outline-offset-8 md:gap-x-10"
                >
                  {/* Marker: a square on the rail, cut out of it by a ring of page colour; turns to a diamond on hover. */}
                  <span
                    aria-hidden
                    className="timeline-node relative mt-[3px] size-3 rounded-[3px] bg-accent shadow-[0_0_0_5px_var(--color-bg-primary)] transition-transform duration-300 ease-out group-hover:rotate-45"
                  >
                    {m.now && <span className="absolute inset-0 rounded-[3px] bg-accent motion-safe:animate-ping" />}
                  </span>

                  <span className="block">
                    <span className="block font-mono text-meta text-quaternary">
                      {m.when ?? String(i + 1).padStart(2, "0")} — {m.org}
                    </span>
                    <h3 className="mt-3 flex items-center gap-2 text-h3 text-primary decoration-accent decoration-2 underline-offset-[6px] group-hover:underline">
                      {m.title}
                      <ArrowUpRight
                        aria-hidden
                        className={cx(
                          "size-5 shrink-0 transition duration-300 ease-out group-hover:rotate-45 group-hover:text-fg-brand-primary md:size-6",
                          m.now ? "text-fg-brand-primary" : "text-fg-quaternary",
                        )}
                      />
                    </h3>
                    <span className="mt-2 block max-w-xl text-body text-pretty text-tertiary">{m.body}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
