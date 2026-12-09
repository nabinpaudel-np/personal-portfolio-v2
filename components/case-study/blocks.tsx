import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { cx } from "@/utils/cx";

/** Text blocks for case studies. Usage and examples: docs/case-studies.md. */

const pad = (n: number) => String(n).padStart(2, "0");

/** Side column of a <Section> — a small label over a list, facts or <Stats>. */
export function Aside({ label, children }: { label?: string; children?: ReactNode }) {
  return (
    <div>
      {label && <p className="font-mono text-meta text-quaternary">{label}</p>}
      <div className={cx("text-body text-tertiary [&>:first-child]:mt-0", label && "mt-5")}>{children}</div>
    </div>
  );
}

/**
 * A chapter of the story: small label, headline, body copy. An <Aside> inside it moves to
 * the right-hand column on large screens.
 */
export function Section({ label, title, children }: { label?: string; title?: string; children?: ReactNode }) {
  const kids = Children.toArray(children);
  const aside = kids.filter((c) => isValidElement(c) && c.type === Aside);
  const body = kids.filter((c) => !(isValidElement(c) && c.type === Aside));

  return (
    // grid-cols-1 (minmax(0, 1fr)), not the implicit auto column: a wide child, like a table
    // that scrolls sideways, must not stretch the column past the screen on phones.
    <section className="mt-24 grid grid-cols-1 gap-x-6 gap-y-12 md:mt-36 lg:grid-cols-12">
      <div className="lg:col-span-7">
        {label && <p className="font-mono text-meta text-quaternary">{label}</p>}
        {title && (
          <h2 className="mt-4 text-h2 text-balance text-primary">
            {title}
          </h2>
        )}
        {body.length > 0 && <div className="mt-6 md:mt-8">{body}</div>}
      </div>
      {aside.length > 0 && <div className="lg:col-span-4 lg:col-start-9 lg:pt-1">{aside}</div>}
    </section>
  );
}

type PointProps = { label?: string; title?: string; index?: number; children?: ReactNode };

/** One numbered item in <Points>: "01 — Label", a title and a line or two. */
export function Point({ label, title, index = 0, children }: PointProps) {
  return (
    <li className="border-t border-primary pt-5">
      <p className="font-mono text-meta text-quaternary">
        {pad(index + 1)}
        {label && ` — ${label}`}
      </p>
      {title && (
        <h3 className="mt-3 text-h3 text-balance text-primary">{title}</h3>
      )}
      {children && <div className="mt-2 text-body text-pretty text-tertiary [&_p]:mt-2">{children}</div>}
    </li>
  );
}

const POINT_COLS: Record<number, string> = {
  1: "",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
  5: "sm:grid-cols-2 lg:grid-cols-5",
  6: "sm:grid-cols-2 lg:grid-cols-3",
};

/** Ruled, numbered columns — features, pillars, process steps. `cols` defaults to the count (max 4). */
export function Points({ cols, children }: { cols?: string; children?: ReactNode }) {
  const items = Children.toArray(children).filter(isValidElement) as ReactElement<PointProps>[];
  const n = Math.min(Math.max(Number(cols) || Math.min(items.length, 4), 1), 6);
  return (
    <ol className={cx("mt-12 grid gap-x-6 gap-y-10 md:mt-16", POINT_COLS[n])}>
      {items.map((child, index) => cloneElement(child, { index }))}
    </ol>
  );
}

/** One figure in <Stats>: the number in mono, what it counts, and an optional line. */
export function Stat({ value, label, children }: { value: string; label?: string; children?: ReactNode }) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-3 gap-y-1 @2xl:gap-x-6 border-b border-secondary py-5 @2xl:grid-cols-12">
      <dt className="order-2 text-body text-quaternary @2xl:col-span-3">{label}</dt>
      <dd className="order-1 font-display text-h2 text-accent tabular-nums @2xl:col-span-3">
        {value}
      </dd>
      {children && (
        <dd className="order-3 col-span-2 text-body text-pretty text-tertiary @2xl:col-span-6 [&_p]:mt-0">{children}</dd>
      )}
    </div>
  );
}

/** Ruled list of figures. Works full width or inside an <Aside>. */
export function Stats({ label, children }: { label?: string; children?: ReactNode }) {
  return (
    <div className="@container mt-16 md:mt-24">
      {label && <p className="font-mono text-meta text-quaternary">{label}</p>}
      <dl className={cx("border-t border-primary", label && "mt-4")}>{children}</dl>
    </div>
  );
}

/** Pull statement. *Emphasis* inside it takes the accent colour. */
export function Quote({ by, children }: { by?: string; children?: ReactNode }) {
  return (
    <figure className="mt-24 max-w-5xl md:mt-36">
      <blockquote className="font-display text-h2 text-balance text-primary [&_em]:text-accent [&_em]:not-italic [&_p]:mt-0 [&_p]:max-w-none [&_p+p]:mt-4">
        {children}
      </blockquote>
      {by && <figcaption className="mt-6 font-mono text-meta text-quaternary">— {by}</figcaption>}
    </figure>
  );
}
