import type { ReactNode } from "react";
import { cx } from "@/utils/cx";

/**
 * Editorial section intro: mono caption → bold headline → supporting copy → actions.
 * No pills. Page titles (`as="h1"`) use text-hero, section titles text-h2 (styles/brand.css).
 */
export default function SectionHeader({
  eyebrow,
  title,
  description,
  actions,
  align = "left",
  as: Heading = "h2",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
}) {
  const centered = align === "center";
  return (
    <div className={cx("flex max-w-4xl flex-col", centered ? "mx-auto items-center text-center" : "items-start", className)}>
      {eyebrow && <p className="mb-5 font-mono text-meta text-quaternary">{eyebrow}</p>}
      <Heading
        className={cx(
          "text-balance text-primary",
          Heading === "h1" ? "text-hero" : "text-h2",
        )}
      >
        {title}
      </Heading>
      {description && <p className="mt-5 max-w-[65ch] text-body-lg text-pretty text-tertiary md:mt-6">{description}</p>}
      {actions && <div className={cx("mt-8 flex flex-wrap gap-3", centered && "justify-center")}>{actions}</div>}
    </div>
  );
}
