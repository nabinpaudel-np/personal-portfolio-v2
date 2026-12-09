import type { ReactNode } from "react";

/**
 * "*every book*" → that phrase in the accent colour. For headlines written in frontmatter
 * (case study `headline`, blog post `headline`). Pass `className` to style the phrase differently.
 */
export function renderAccent(text: string, className = "text-accent"): ReactNode {
  return text.split(/\*([^*]+)\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className={className}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}
