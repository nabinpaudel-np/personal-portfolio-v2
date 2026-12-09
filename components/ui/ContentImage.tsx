import Image from "next/image";
import { isPassThrough, publicImageSize } from "@/lib/media";
import { cx } from "@/utils/cx";

/**
 * An image written in Markdown / MDX (`![Alt](/path.png)`), via next/image. Server only.
 *
 * Local files get their real width/height read at build time (lib/media.ts), so the image shows
 * at its natural aspect ratio, full width, with its space reserved — no jump while it loads — and
 * the optimizer serves a resized WebP per `sizes`.
 * Remote URLs (and formats we can't measure, like AVIF) can't be sized up front: they sit whole
 * (`object-contain`) in a 16:9 frame instead. Remote ones skip the optimizer, so their hosts
 * needn't be listed in next.config.mjs. Renders inline elements, so it's valid inside a <p>.
 */
export default function ContentImage({
  src,
  alt,
  sizes,
  className,
}: {
  src: string;
  alt: string;
  /** How wide the image renders, e.g. "(min-width: 1024px) 720px, 100vw". */
  sizes: string;
  /** Spacing and shape; width is always full. */
  className?: string;
}) {
  const size = publicImageSize(src);

  if (size) {
    return (
      <Image
        src={src}
        alt={alt}
        width={size.width}
        height={size.height}
        sizes={sizes}
        unoptimized={isPassThrough(src)}
        className={cx("block h-auto w-full", className)}
      />
    );
  }

  return (
    <span className={cx("relative block aspect-video w-full overflow-clip bg-secondary", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        unoptimized={!src.startsWith("/") || isPassThrough(src)}
        className="object-contain"
      />
    </span>
  );
}
