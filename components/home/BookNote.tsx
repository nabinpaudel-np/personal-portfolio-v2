import Image from "next/image";
import Container from "@/components/layout/Container";
import { findPublicFile } from "@/lib/media";

/**
 * Book recommendation: quote on the left, the book photo on the right.
 *
 * Photo: `public/personal-mba.(jpg|jpeg|png|webp|avif)` — detected at build time; without it
 * a typographic placeholder shows. It's cropped to a 4:5 frame (object-cover), so a portrait
 * shot with the book centred works best, at least 800px wide to stay sharp on retina screens.
 */
function findCover() {
  return findPublicFile("", "personal-mba");
}

/** Typographic stand-in cover until the photo is added. Sized in cqw so it scales with the frame. */
function PlaceholderCover() {
  return (
    <div className="@container relative aspect-[2/3] w-[62%] border border-secondary bg-primary text-primary">
      <span aria-hidden className="absolute inset-y-0 left-[5%] w-px bg-tertiary" />
      <div className="absolute inset-0 flex flex-col justify-between p-[9cqw] pl-[14cqw]">
        <span className="block h-[1.2cqw] w-1/4 bg-accent" />
        <p className="font-poster text-[10.5cqw] leading-[0.95]">
          THE
          <br />
          PERSONAL
          <br />
          MBA
        </p>
        <span className="font-mono text-[max(12px,5cqw)] text-tertiary">Josh Kaufman</span>
      </div>
    </div>
  );
}

export default function BookNote() {
  const cover = findCover();

  return (
    <section aria-label="Book recommendation" className="py-16 md:py-24">
      <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <figure className="lg:col-span-7">
          <blockquote cite="https://personalmba.com">
            <p className="relative font-display text-h3 text-pretty text-primary">
              <span aria-hidden className="absolute right-full">
                “
              </span>
              The vast majority of modern business practice requires little more than{" "}
              <span className="text-accent">common sense</span>, simple arithmetic, and
              knowledge of a few very important ideas and principles.
              <span aria-hidden>”</span>
            </p>
          </blockquote>

          <figcaption className="mt-8 font-mono text-meta text-primary">
            Josh Kaufman,
            <br />
            <cite className="not-italic">The Personal MBA</cite>
          </figcaption>
        </figure>

        <div className="w-full max-w-sm lg:col-span-4 lg:col-start-9 lg:max-w-none">
          <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-3xl bg-secondary">
            {cover ? (
              <Image
                src={cover}
                alt="The Personal MBA by Josh Kaufman"
                fill
                sizes="(min-width: 1280px) 384px, (min-width: 1024px) 30vw, 384px"
                className="object-cover"
              />
            ) : (
              <PlaceholderCover />
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
