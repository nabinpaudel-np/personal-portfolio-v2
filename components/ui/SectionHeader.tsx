import type { ReactNode } from "react";
import { cx } from "@/utils/cx";

/**
 * Editorial section intro: mono caption → bold headline → supporting copy → actions.
 * No pills. Page titles (`as="h1"`) run larger than section titles.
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
      {eyebrow && <p className="mb-5 font-mono text-xs text-quaternary">{eyebrow}</p>}
      <Heading
        className={cx(
          "font-bold tracking-display text-balance text-primary",
          Heading === "h1"
            ? "text-[44px] leading-[1.02] sm:text-[64px] xl:text-[80px] xl:leading-[0.98]"
            : "text-display-md md:text-display-xl",
        )}
      >
        {title}
      </Heading>
      {description && <p className="mt-5 max-w-2xl text-lg text-pretty text-tertiary md:mt-6 md:text-xl">{description}</p>}
      {actions && <div className={cx("mt-8 flex flex-wrap gap-3", centered && "justify-center")}>{actions}</div>}
    </div>
  );
}
