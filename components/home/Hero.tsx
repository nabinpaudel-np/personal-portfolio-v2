import Image from "next/image";
import { ArrowRight } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import Container from "@/components/layout/Container";
import { findPublicFile, findPublicFiles, VIDEO } from "@/lib/media";
import HeroVideo from "./HeroVideo";
import Numbers from "./Numbers";

/**
 * A full-height photo panel, inset from the page edges, with the headline, buttons and the
 * numbers over its lower half. The photo is `public/hero-bg.<jpg|jpeg|png|webp|avif>` (falls back to the
 * portrait). Drop in `public/hero.mp4` (and optionally `.webm`) and it plays instead — both
 * detected at build time, no code change. Text stays white in both themes, over a dark scrim.
 */
function findHeroVideo() {
  return findPublicFiles("", "hero", VIDEO.map((v) => v.ext)).map((f) => ({
    src: f.url,
    type: VIDEO.find((v) => v.ext === f.ext)!.type,
  }));
}

export default function Hero() {
  const video = findHeroVideo();
  const photo = findPublicFile("", "hero-bg") ?? "/NabinPaudel.jpg";

  return (
    <section className="px-2 pt-1 md:px-4 md:pt-2">
      <div className="relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col justify-end overflow-clip rounded-3xl bg-secondary text-white md:min-h-[min(calc(100svh-5rem),960px)]">
        {/* Phones: the photo keeps a fixed 440px at the top and fades out, so the face stays clear of the
            text however tall the panel grows. From md it fills the panel. */}
        <div className="absolute inset-x-0 top-0 -z-20 h-[440px] [mask-image:linear-gradient(to_bottom,black_55%,transparent)] md:h-full md:[mask-image:none]">
          {video.length > 0 ? (
            <HeroVideo sources={video} className="absolute inset-0 size-full object-cover" />
          ) : (
            <Image
              src={photo}
              alt="Nabin Paudel mapping out a project timeline on a whiteboard"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[30%_30%]"
            />
          )}
        </div>
        {/* Scrim: dark from the bottom and the left, where the text sits; the top of the photo stays clear. */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(0_0_0/0.92)_0%,rgb(0_0_0/0.72)_45%,rgb(0_0_0/0)_85%),linear-gradient(to_right,rgb(0_0_0/0.55),rgb(0_0_0/0)_65%)]"
        />

        <Container className="pt-48 pb-6 md:pt-56 md:pb-8">
          {/* From lg: headline on the left, the paragraph and buttons in a column on the right, bottoms
              aligned. Below lg they stack. */}
          <div className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-8">
            <div className="lg:col-span-7">
              {/* Frosted pill, so the small line stays readable over a bright photo. */}
              <p className="inline-flex rounded-full bg-black/35 px-3 py-1.5 font-mono text-meta text-white/85 ring-1 ring-white/15 backdrop-blur-md">
                Nabin Paudel — Technical Project Manager<span className="hidden sm:inline">, Kathmandu</span>
              </p>

              {/* Tone carries the line: a little (600, faded), a lot (700, full white). */}
              <h1 className="mt-5 text-hero text-balance">
                <span className="block font-semibold text-white/65">A little bit of strategy.</span>
                <span className="block font-poster text-white">A lot of execution.</span>
              </h1>
            </div>

            <div className="mt-6 lg:col-span-5 lg:mt-0 xl:col-span-4 xl:col-start-9">
              <p className="max-w-xl text-body-lg text-pretty text-white/80">
                From writing code and managing products to building businesses and leading teams, I enjoy figuring things
                out, bringing people together, and making things happen.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/work" size="xl" color="primary" iconTrailing={<ArrowRight data-icon />}>
                  Explore my work
                </Button>
                <Button href="/about" size="xl" color="secondary-inverse">
                  More about me
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/25 pt-6 md:mt-14">
            <Numbers />
          </div>
        </Container>
      </div>
    </section>
  );
}
