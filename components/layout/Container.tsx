import type { ReactNode } from "react";
import { cx } from "@/utils/cx";

/** Untitled UI container: 1280px max, 16px gutters on mobile, 32px from md. */
export default function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cx("mx-auto w-full max-w-container px-4 md:px-8", className)}>{children}</div>;
}
