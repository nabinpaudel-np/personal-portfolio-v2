import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { ArrowRight } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import Container from "@/components/layout/Container";
import HeroVideo from "./HeroVideo";

/**
 * Drop `public/hero.mp4` (and optionally `public/hero.webm`) in and the hero's
 * media frame plays it — detected at build time, no code change. Until then the
 * frame shows the portrait.
 */
function findHeroVideo() {
  const candidates = [
    { file: "hero.webm", type: "video/webm" },
    { file: "hero.mp4", type: "video/mp4" },
  ];
  return candidates
    .filter((c) => fs.existsSync(path.join(process.cwd(), "public", c.file)))
    .map((c) => ({ src: `/${c.file}`, type: c.type }));
}

export default function Hero() {
  const video = findHeroVideo();

  return (
    <section className="pt-10 pb-16 md:pt-16 md:pb-24">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs text-quaternary">Nabin Paudel — Technical Project Manager, Kathmandu</p>

          {/* The weight contrast carries the line: a little (light), a lot (heavy). */}
          <h1 className="mt-6 text-[40px] leading-[1.04] tracking-display text-primary sm:text-[52px] lg:text-[46px] xl:text-[60px]">
            <span className="block font-light">A little bit of strategy.</span>
            <span className="mt-1 block font-poster">A lot of execution.</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg text-pretty text-tertiary md:text-xl">
            From writing code and managing products to building businesses and leading teams, I enjoy figuring things out,
            bringing people together, and making things happen.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/work" size="xl" color="primary" iconTrailing={<ArrowRight data-icon />}>
              Explore my work
            </Button>
            <Button href="/about" size="xl" color="secondary">
              More about me
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative isolate aspect-[4/5] overflow-hidden rounded-3xl bg-neutral-100">
            {video.length > 0 ? (
              <HeroVideo sources={video} />
            ) : (
              <Image
                src="/NabinPaudel.jpg"
                alt="Nabin Paudel speaking at a conference in Kathmandu"
                fill
                priority
                sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw"
                className="-z-20 object-cover object-[50%_22%]"
              />
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
