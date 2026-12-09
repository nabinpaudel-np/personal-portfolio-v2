import Image from "next/image";
import Container from "@/components/layout/Container";
import HeroVideo from "@/components/home/HeroVideo";
import { IMAGE_EXT, VIDEO, findPublicFile, findPublicFiles } from "@/lib/media";
import { cx } from "@/utils/cx";

/**
 * "Off the clock" on /about: life outside work as an editorial photo grid.
 *
 * Media: drop files into `public/life/`, named after `file` below (any case: `.JPG` is fine):
 * - photos: jpg, jpeg, png, webp, avif
 * - animations: gif (served as-is, so keep it small). An mp4/webm clip loops silently, is far
 *   lighter than a GIF, and pauses for reduced-motion users.
 * Detected at build time, no code change. Until a file exists, its tile shows the expected path.
 *
 * Each photo fills its tile (cropped to the tile's shape, centred). Add, remove or reorder
 * entries freely: tiles follow a repeating layout (SLOTS), so the grid stays balanced whatever
 * the count. Landscape shots suit the wide tiles (index 1, 9…).
 */
const MOMENTS: { file: string; title: string; note: string; alt?: string }[] = [
  { file: "cycling", title: "Cycling", note: "Early starts and long climbs" },
  { file: "remote-work", title: "Working remotely", note: "Laptop open, somewhere far from an office", alt: "Working on a laptop outdoors" },
  { file: "rajasthan", title: "Rajasthan", note: "Forts, colour and far too many photos" },
  { file: "singapore", title: "Singapore", note: "Travel" },
  { file: "annapurna-base-camp", title: "Annapurna Base Camp", note: "4,130 m, on foot", alt: "At Annapurna Base Camp" },
  { file: "motorbiking", title: "Motorbiking", note: "Weekends on two wheels" },
  { file: "thailand", title: "Thailand", note: "Travel" },
  { file: "banglore", title: "Bangalore", note: "Travel" },
];

/**
 * Desktop layout, repeating every 8 tiles: a 4 + 8 row, then two rows of three.
 * Mobile: 2 columns; the first two tiles of each cycle run full width so no tile sits alone.
 */
const SLOTS = [
  { span: "col-span-2 md:col-span-4", aspect: "aspect-[4/3] md:aspect-square" },
  { span: "col-span-2 md:col-span-8", aspect: "aspect-[16/11]" },
  { span: "md:col-span-4", aspect: "aspect-square" },
  { span: "md:col-span-4", aspect: "aspect-square" },
  { span: "md:col-span-4", aspect: "aspect-[3/2]" },
  { span: "md:col-span-4", aspect: "aspect-[3/2]" },
  { span: "md:col-span-4", aspect: "aspect-[4/5]" },
  { span: "md:col-span-4", aspect: "aspect-square" },
];

type Media =
  | { kind: "video"; sources: { src: string; type: string }[] }
  | { kind: "image"; src: string }
  | { kind: "missing" };

function findMedia(name: string): Media {
  const videos = findPublicFiles("life", name, VIDEO.map((v) => v.ext));
  if (videos.length > 0) {
    return { kind: "video", sources: videos.map((f) => ({ src: f.url, type: VIDEO.find((v) => v.ext === f.ext)!.type })) };
  }
  const src = findPublicFile("life", name, IMAGE_EXT);
  return src ? { kind: "image", src } : { kind: "missing" };
}

export default function LifeGallery() {
  return (
    <section aria-labelledby="life-title" className="py-16 md:py-24">
      <Container>
        <div className="grid gap-4 md:grid-cols-12 md:gap-6">
          <p className="font-mono text-meta text-quaternary md:col-span-3 md:pt-3">Off the clock</p>
          <h2
            id="life-title"
            className="max-w-[65ch] font-display text-h2 text-balance text-primary md:col-span-9"
          >
            Away from the roadmap: bikes, mountains and new cities.
          </h2>
        </div>

        <ul className="mt-10 grid grid-cols-2 items-start gap-x-3 gap-y-8 md:mt-14 md:grid-cols-12 md:gap-x-5 md:gap-y-12">
          {MOMENTS.map((m, i) => {
            const slot = SLOTS[i % SLOTS.length];
            const media = findMedia(m.file);
            const wide = slot.span.includes("md:col-span-8");

            return (
              <li key={m.file} className={slot.span}>
                <figure>
                  <div className={cx("relative overflow-clip rounded-3xl bg-secondary", slot.aspect)}>
                    {media.kind === "video" && (
                      <HeroVideo sources={media.sources} className="absolute inset-0 size-full object-cover" />
                    )}
                    {media.kind === "image" && (
                      <Image
                        src={media.src}
                        alt={m.alt ?? m.title}
                        fill
                        unoptimized={media.src.endsWith(".gif")}
                        sizes={
                          wide
                            ? "(min-width: 1280px) 808px, (min-width: 768px) 66vw, 100vw"
                            : "(min-width: 1280px) 392px, (min-width: 768px) 33vw, 50vw"
                        }
                        className="object-cover"
                      />
                    )}
                    {media.kind === "missing" && (
                      <span className="absolute inset-x-3 bottom-3 font-mono text-meta break-words text-quaternary md:inset-x-4 md:bottom-4">
                        public/life/<wbr />
                        {m.file}.jpg
                      </span>
                    )}
                  </div>
                  <figcaption className="mt-3">
                    <span className="block text-ui text-primary">{m.title}</span>
                    <span className="block text-ui text-tertiary">{m.note}</span>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
