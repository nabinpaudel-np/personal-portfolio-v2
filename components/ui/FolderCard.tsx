import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@untitledui/icons";
import { cx } from "@/utils/cx";

/**
 * A project as a file folder: numbered tab, title and one meta line, then a stack of sheets
 * with the cover in front and a round arrow in its notched corner. Used by the homepage's
 * Selected work and the /case-studies index. Tab and notch shapes: styles/globals.css → .work-tab, .work-notch.
 *
 * Colour comes from the card's position, dark → bright, same ramp as "What I do".
 * Without a cover, a neutral app-screen skeleton stands in.
 */

// Dark → bright. Text colours keep WCAG AA on each folder.
const SURFACE = { folder: "[--folder:var(--color-bg-secondary)]", text: "text-primary", muted: "text-tertiary", button: "bg-accent text-on-accent" };
const RAISED = { folder: "[--folder:var(--color-bg-tertiary)]", text: "text-primary", muted: "text-tertiary", button: "bg-accent text-on-accent" };
const DEEP_AQUA = { folder: "[--folder:var(--color-accent-muted)]", text: "text-primary", muted: "text-primary", button: "bg-primary text-primary" };
const AQUA = { folder: "[--folder:var(--color-accent)]", text: "text-on-accent", muted: "text-on-accent/75", button: "bg-primary text-primary" };

/** Rows of four use the full ramp, as the four "What I do" folders do; shorter lists skip the raised grey. */
const RAMPS = { short: [SURFACE, DEEP_AQUA, AQUA], long: [SURFACE, RAISED, DEEP_AQUA, AQUA] };

type FolderCardProps = {
  /** Position in the list, from 0: sets the number on the tab and the colour. */
  index: number;
  /** How many cards are in the list; four or more use the four-step colour ramp. */
  total?: number;
  tab: string;
  title: string;
  meta?: string;
  href: string;
  /** Public URL of the cover, or null for the placeholder screen. */
  cover: string | null;
  /** `sizes` for the cover image, matching the card's width in its grid. */
  sizes: string;
  /** CSS object-position for the 4:3 crop of the cover. Defaults to the top, which suits app screenshots. */
  coverPosition?: string;
  /** Heading level for the title when the cards are a page's main list; a plain span otherwise. */
  titleAs?: "h2" | "h3" | "span";
};

/** Neutral app-screen skeleton until the real cover is added. */
function PlaceholderScreen() {
  return (
    <span className="absolute inset-0 flex flex-col bg-primary">
      <span className="flex items-center gap-1.5 border-b border-secondary px-3 py-2.5">
        <span className="size-2 rounded-full bg-quaternary" />
        <span className="size-2 rounded-full bg-quaternary" />
        <span className="size-2 rounded-full bg-quaternary" />
      </span>
      <span className="grid flex-1 grid-cols-3 gap-3 p-4">
        <span className="col-span-2 space-y-2.5">
          <span className="block h-3 w-4/5 rounded-sm bg-quaternary" />
          <span className="block h-2 w-full rounded-sm bg-tertiary" />
          <span className="block h-2 w-3/4 rounded-sm bg-tertiary" />
          <span className="mt-4 block h-6 w-1/3 rounded-sm bg-accent" />
        </span>
        <span className="block rounded-sm bg-tertiary" />
        <span className="col-span-3 block rounded-sm bg-tertiary" />
      </span>
    </span>
  );
}

export default function FolderCard({
  index,
  total = 3,
  tab,
  title,
  meta,
  href,
  cover,
  sizes,
  coverPosition = "top",
  titleAs: Title = "span",
}: FolderCardProps) {
  const ramp = total >= 4 ? RAMPS.long : RAMPS.short;
  const color = ramp[index % ramp.length];

  return (
    <Link
      href={href}
      className={cx(
        "group flex h-full flex-col outline-brand transition-transform duration-300 ease-out hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-offset-4",
        color.folder,
        color.text,
      )}
    >
      {/* Tab, flush left — only the right shoulder. */}
      <span className="work-tab relative -mb-px flex h-10 w-fit max-w-[85%] items-center gap-3 rounded-t-xl bg-(--folder) px-4 md:h-12 md:px-5">
        <span className={cx("font-mono text-meta", color.muted)}>{String(index + 1).padStart(2, "0")}</span>
        <span className="truncate text-ui">{tab}</span>
      </span>

      {/* A div, so an h2 title sits in valid markup (a link may hold blocks; a span may not).
          Fills the grid row and pins the sheets to the bottom, so covers line up when a title wraps. */}
      <div className="flex flex-1 flex-col rounded-tr-xl rounded-b-xl bg-(--folder) p-6">
        <div className="mb-6">
          <Title className="block font-display text-h3 text-balance">
            {title}
          </Title>
          {meta && <span className={cx("mt-1 block text-meta", color.muted)}>{meta}</span>}
        </div>

        {/* Sheets in the folder: two behind, the cover in front with a notch for the arrow. */}
        <span className="relative mt-auto block pt-6">
          <span className="absolute inset-x-[12%] top-0 h-1/3 rounded-xl bg-current/10 transition-transform duration-300 ease-out group-hover:-translate-y-2" />
          <span className="absolute inset-x-[6%] top-3 h-1/3 rounded-xl bg-current/20 transition-transform duration-300 ease-out group-hover:-translate-y-1" />

          <span className="relative block">
            <span className="work-notch relative block aspect-[4/3] overflow-clip rounded-xl bg-primary">
              {cover ? (
                <Image
                  src={cover}
                  alt={`${title} — cover`}
                  fill
                  sizes={sizes}
                  className="object-cover"
                  style={{ objectPosition: coverPosition }}
                />
              ) : (
                <PlaceholderScreen />
              )}
            </span>

            <span
              aria-hidden
              className={cx(
                "absolute -right-5 -bottom-5 flex size-14 items-center justify-center rounded-full transition-transform duration-300 ease-out group-hover:scale-105",
                color.button,
              )}
            >
              <ArrowUpRight className="size-6 transition-transform duration-300 ease-out group-hover:rotate-45" />
            </span>
          </span>
        </span>
      </div>
    </Link>
  );
}
