import Link from "next/link";
import { ArrowUpRight } from "@untitledui/icons";
import Container from "@/components/layout/Container";
import { CAPABILITIES } from "@/lib/profile";

/** Small square markers on a cell's corners — the poster-grid detail. */
function Corners() {
  const dot = "absolute size-[7px] rounded-full bg-neutral-950";
  return (
    <span aria-hidden>
      <span className={`${dot} -top-[4px] -left-[4px]`} />
      <span className={`${dot} -top-[4px] -right-[4px]`} />
      <span className={`${dot} -bottom-[4px] -left-[4px]`} />
      <span className={`${dot} -right-[4px] -bottom-[4px]`} />
    </span>
  );
}

const cell = "relative flex min-h-[300px] flex-col justify-between p-6 md:p-8";

export default function WhatIDo() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="text-display-lg font-bold tracking-display text-primary md:text-[80px] md:leading-[0.95] lg:col-span-7">
            What I do
          </h2>
          <p className="text-lg text-pretty text-tertiary lg:col-span-5">
            Project management is the core engine. Years inside software architectures, business building, growth funnels,
            and team operations make me useful far beyond a status updater.
          </p>
        </div>

        <div className="mt-12 grid border-t border-l border-secondary sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
          <div className={`${cell} border-r border-b border-secondary bg-neutral-950 text-white`}>
            <Corners />
            <span className="font-mono text-xs text-neutral-400">Nabin Paudel</span>
            <p className="font-poster text-[34px] leading-[1] md:text-[40px]">
              NOT JUST A PROJECT MANAGER.
            </p>
          </div>

          {CAPABILITIES.map((b, i) => (
            <article key={b.title} className={`${cell} border-r border-b border-secondary`}>
              <Corners />
              <span className="font-mono text-xs text-quaternary">0{i + 1}</span>
              <div>
                <h3 className="text-2xl font-semibold tracking-display text-primary">{b.title}</h3>
                <p className="mt-3 text-md text-tertiary">{b.body}</p>
                <p className="mt-5 text-sm text-quaternary">{b.tags.join(" · ")}</p>
              </div>
            </article>
          ))}

          <Link
            href="/services"
            className={`${cell} group border-r border-b border-secondary bg-brand-500 text-neutral-950 outline-brand focus-visible:outline-2 focus-visible:-outline-offset-4`}
          >
            <Corners />
            <span className="flex items-start justify-between font-mono text-xs">
              Services
              <ArrowUpRight className="size-8 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden />
            </span>
            <span className="font-poster text-[34px] leading-[1] md:text-[40px]">SEE HOW WE CAN WORK.</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
