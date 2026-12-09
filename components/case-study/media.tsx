import { Children, cloneElement, isValidElement, type CSSProperties, type ReactElement, type ReactNode } from "react";
import Image from "next/image";
import { Image01 } from "@untitledui/icons";
import ContentImage from "@/components/ui/ContentImage";
import { isPassThrough as isStatic } from "@/lib/media";
import { cx } from "@/utils/cx";
import { resolveAsset, type Asset } from "./assets";

/**
 * Images for case studies: <Gallery> lays out <Shot>s (and <Note>s); a <Shot> on its own
 * is a full-width figure. Files come from public/case-studies/<slug>/ — see docs/case-studies.md.
 */

export type Frame = "photo" | "phone" | "screen" | "browser" | "plain";
export type Layout = "bento" | "row" | "grid";

/** Missing files show their expected name while developing; production shows a quiet panel. */
const SHOW_NAMES = process.env.NODE_ENV !== "production";

const pad = (n: number) => String(n).padStart(2, "0");
const isOn = (v: unknown) => v === true || v === "" || v === "true";

function Placeholder({ name }: { name: string }) {
  return (
    <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-3 text-center">
      <Image01 aria-hidden className="size-5 text-fg-quaternary" />
      {SHOW_NAMES && <span className="font-mono text-meta break-all text-quaternary">{name}</span>}
    </span>
  );
}

function Picture({ asset, alt, sizes, fit }: { asset: Asset; alt: string; sizes: string; fit: string }) {
  if (!asset.url) return <Placeholder name={asset.name} />;
  return <Image src={asset.url} alt={alt} fill sizes={sizes} unoptimized={isStatic(asset.url)} className={fit} />;
}

/** The framed image: a panel sized by `aspect` (or filling its tile in a bento). */
function Media({
  asset,
  alt,
  frame,
  sizes,
  fill,
  aspect,
}: {
  asset: Asset;
  alt: string;
  frame: Frame;
  sizes: string;
  fill?: boolean;
  aspect?: string;
}) {
  const style: CSSProperties | undefined = !fill && aspect ? { aspectRatio: aspect } : undefined;

  if (frame === "browser") {
    // A website in a browser window, 16:10 below the toolbar, on a grey panel. A tall full-page
    // screenshot shows its top.
    return (
      <span className={cx("flex items-center justify-center rounded-3xl bg-secondary p-[4%]", fill && "h-full")} style={style}>
        <span className="block w-full overflow-clip rounded-lg bg-primary ring-1 ring-secondary">
          <span aria-hidden className="flex items-center gap-1.5 border-b border-secondary px-3 py-2.5">
            <span className="size-2 rounded-full bg-quaternary" />
            <span className="size-2 rounded-full bg-quaternary" />
            <span className="size-2 rounded-full bg-quaternary" />
            <span className="ml-3 h-2 w-1/3 rounded-full bg-tertiary" />
          </span>
          <span className="relative block aspect-[16/10]">
            <Picture asset={asset} alt={alt} sizes={sizes} fit="object-cover object-top" />
          </span>
        </span>
      </span>
    );
  }

  if (frame === "phone") {
    // A phone-shaped screen standing in a grey panel.
    return (
      <span className={cx("relative block overflow-clip rounded-3xl bg-secondary", fill && "h-full")} style={style}>
        <span className="absolute top-[7%] bottom-[7%] left-1/2 block aspect-[9/19.5] max-w-[86%] -translate-x-1/2 overflow-clip rounded-[18px] bg-primary ring-1 ring-secondary md:rounded-[24px]">
          <Picture asset={asset} alt={alt} sizes={sizes} fit="object-cover object-top" />
        </span>
      </span>
    );
  }

  if (frame === "screen") {
    // Desktop / tablet / TV screenshot, 16:10, on a grey panel.
    return (
      <span
        className={cx("flex items-center justify-center rounded-3xl bg-secondary p-[5%]", fill && "h-full")}
        style={style}
      >
        <span className="relative block aspect-[16/10] max-h-full w-full overflow-clip rounded-lg bg-primary ring-1 ring-secondary">
          <Picture asset={asset} alt={alt} sizes={sizes} fit="object-cover object-top" />
        </span>
      </span>
    );
  }

  if (frame === "plain") {
    // Charts, diagrams, maps: never cropped, framed by a hairline.
    return (
      <span
        className={cx("relative block overflow-clip rounded-3xl border border-secondary bg-secondary", fill && "h-full")}
        style={style}
      >
        <span className="absolute inset-[4%] block">
          <Picture asset={asset} alt={alt} sizes={sizes} fit="object-contain" />
        </span>
      </span>
    );
  }

  return (
    <span className={cx("relative block overflow-clip rounded-3xl bg-secondary", fill && "h-full")} style={style}>
      <Picture asset={asset} alt={alt} sizes={sizes} fit="object-cover" />
    </span>
  );
}

const DEFAULT_ASPECT: Record<Frame, string | undefined> = {
  photo: "4/3",
  phone: "9/14",
  screen: undefined, // sized by the 16:10 screen + padding
  browser: undefined, // sized by the toolbar, the 16:10 viewport + padding
  plain: "4/3",
};

export type ShotProps = {
  /** File name in public/case-studies/<slug>/, with or without extension. */
  src: string;
  alt?: string;
  /** Short name under the image. Numbered automatically in a row gallery ("01 Today"). */
  label?: string;
  /** A sentence under the label. */
  caption?: string;
  frame?: Frame;
  /** Bento: span both rows. */
  tall?: boolean | string;
  /** Grid: span two columns. */
  wide?: boolean | string;
  /** Panel shape, e.g. "16/9". */
  aspect?: string;
  // Set by <Gallery>:
  index?: number;
  layout?: Layout;
};

function Caption({ number, label, caption }: { number?: string; label?: string; caption?: string }) {
  if (!label && !caption) return null;
  return (
    <figcaption className="mt-3">
      {label && (
        <span className="flex gap-2">
          {number && <span className="font-mono text-meta text-quaternary">{number}</span>}
          <span className="text-ui text-primary">{label}</span>
        </span>
      )}
      {caption && <span className="mt-1 block text-body text-pretty text-tertiary">{caption}</span>}
    </figcaption>
  );
}

/** Builds <Shot> for one case study, so `src` resolves inside that study's folder. */
export function makeShot(slug: string) {
  return function Shot({ src, alt, label, caption, frame = "photo", tall, wide, aspect, index = 0, layout }: ShotProps) {
    const asset = resolveAsset(slug, src);
    const text = alt ?? label ?? "";

    if (layout === "bento") {
      return (
        <div className={cx("min-h-0", isOn(tall) && "row-span-2")}>
          <Media asset={asset} alt={text} frame={frame} fill sizes="(min-width: 768px) 33vw, 50vw" />
        </div>
      );
    }

    if (layout === "row") {
      // Phones: five to a row on large screens (same size in every row); more than five scroll.
      const width =
        frame === "phone" ? "w-[62%] sm:w-[40%] md:w-[30%] lg:w-[calc((100%-5rem)/5)]" : "w-[85%] sm:w-[60%] lg:w-[44%]";
      return (
        <figure className={cx("shrink-0 snap-start", width)}>
          <Media
            asset={asset}
            alt={text}
            frame={frame}
            aspect={aspect ?? DEFAULT_ASPECT[frame]}
            sizes={frame === "phone" ? "(min-width: 1024px) 240px, 60vw" : "(min-width: 1024px) 560px, 85vw"}
          />
          <Caption number={pad(index + 1)} label={label} caption={caption} />
        </figure>
      );
    }

    if (layout === "grid") {
      return (
        <figure className={cx("min-w-0", isOn(wide) && "sm:col-span-2")}>
          <Media
            asset={asset}
            alt={text}
            frame={frame}
            aspect={aspect ?? DEFAULT_ASPECT[frame]}
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          />
          <Caption label={label} caption={caption} />
        </figure>
      );
    }

    // On its own: full width.
    return (
      <figure className="mt-10 md:mt-14">
        <Media
          asset={asset}
          alt={text}
          frame={frame}
          aspect={aspect ?? (frame === "photo" ? "16/9" : DEFAULT_ASPECT[frame])}
          sizes="(min-width: 1280px) 1216px, 100vw"
        />
        <Caption label={label} caption={caption} />
      </figure>
    );
  };
}

/** Text tile for a bento — a pill, a small meta line, and a short statement. */
export function Note({ tag, meta, children }: { tag?: string; meta?: string; children?: ReactNode }) {
  return (
    <div className="flex h-full min-h-0 flex-col justify-between gap-4 overflow-clip rounded-3xl bg-secondary p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {tag && <span className="rounded-full bg-accent px-3 py-1 text-ui text-on-accent">{tag}</span>}
        {meta && <span className="font-mono text-meta text-tertiary">{meta}</span>}
      </div>
      <div className="font-display text-h3 text-primary [&_p]:mt-0 [&_p]:max-w-none">
        {children}
      </div>
    </div>
  );
}

const GRID_COLS: Record<number, string> = {
  1: "",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-2 lg:grid-cols-4",
};

/**
 * Lays out its children:
 * - `bento` — the hero mosaic: 3 columns × 2 rows, filled column by column; a `tall` Shot takes a whole column.
 * - `row`   — a swipeable strip of numbered screens (walkthroughs, modes).
 * - `grid`  — an even grid (`cols` 1–4, default up to 3).
 * `frame` sets every Shot's frame unless a Shot sets its own.
 */
export function Gallery({
  layout = "grid",
  cols,
  frame,
  caption,
  children,
}: {
  layout?: Layout;
  cols?: string;
  frame?: Frame;
  caption?: string;
  children?: ReactNode;
}) {
  const items = Children.toArray(children).filter(isValidElement) as ReactElement<ShotProps>[];
  const count = items.length;
  const kids = items.map((child, index) =>
    cloneElement(child, { index, layout, frame: child.props.frame ?? frame }),
  );
  const note = caption ? <p className="mt-4 text-body text-pretty text-tertiary">{caption}</p> : null;

  if (layout === "bento") {
    return (
      <div className="mt-10 md:mt-14">
        <div className="grid auto-rows-[190px] grid-cols-2 gap-3 sm:auto-rows-[260px] md:h-[clamp(460px,44vw,620px)] md:grid-flow-col md:grid-cols-3 md:grid-rows-2 md:gap-4">
          {kids}
        </div>
        {note}
      </div>
    );
  }

  if (layout === "row") {
    return (
      <div className="mt-10 md:mt-14">
        <div className="scrollbar-hide -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 md:-mx-8 md:scroll-px-8 md:gap-5 md:px-8">
          {kids}
        </div>
        {note}
      </div>
    );
  }

  const n = Math.min(Math.max(Number(cols) || Math.min(count, 3), 1), 4);
  return (
    <div className="mt-10 md:mt-14">
      <div className={cx("grid gap-x-4 gap-y-8 md:gap-x-5", GRID_COLS[n])}>{kids}</div>
      {note}
    </div>
  );
}

/** Markdown images (`![Alt](diagram.png)`) resolve from the same folder. Inline, so it's valid inside a paragraph. */
export function makeMarkdownImage(slug: string) {
  return function MarkdownImage({ src, alt }: { src?: string; alt?: string }) {
    const asset = resolveAsset(slug, typeof src === "string" ? src : "");
    if (!asset.url) {
      return (
        <span className="relative mt-10 block aspect-[16/9] rounded-3xl bg-secondary">
          <Placeholder name={asset.name} />
        </span>
      );
    }
    return (
      <ContentImage src={asset.url} alt={alt ?? ""} sizes="(min-width: 1280px) 1216px, 100vw" className="mt-10 rounded-3xl" />
    );
  };
}
