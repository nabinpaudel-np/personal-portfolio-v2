import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";
import { mdxComponents } from "@/components/mdx";
import { Aside, Point, Points, Quote, Section, Stat, Stats } from "./blocks";
import { Gallery, makeMarkdownImage, makeShot, Note } from "./media";

/**
 * Everything a case study's markdown can use. Built per study so image names resolve
 * inside public/case-studies/<slug>/ (server components have no context to carry it).
 *
 * Plain markdown sizes itself from the surrounding block, so the same paragraph reads
 * right in a Section body, a Point or an Aside.
 */
export function makeCaseStudyComponents(slug: string): MDXComponents {
  return {
    // Shared with blog posts: links, code, tables.
    a: mdxComponents.a,
    pre: mdxComponents.pre,
    code: mdxComponents.code,
    table: mdxComponents.table,

    p: (props) => <p {...props} className="mt-5 max-w-3xl text-pretty first:mt-0" />,
    ul: (props) => <ul {...props} className="mt-5 max-w-3xl space-y-2 first:mt-0" />,
    ol: (props) => <ol {...props} className="mt-5 max-w-3xl list-decimal space-y-2 pl-5 first:mt-0" />,
    li: ({ children, ...props }) => (
      <li
        {...props}
        className="relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:size-1.5 before:bg-accent [ol>&]:pl-1 [ol>&]:before:hidden"
      >
        {children}
      </li>
    ),
    strong: (props) => <strong {...props} className="font-semibold text-primary" />,
    // ## outside a Section: a plain section headline (older studies are written this way).
    h2: (props) => (
      <h2
        {...props}
        className="mt-24 max-w-4xl scroll-mt-24 text-h2 text-balance text-primary first:mt-0 md:mt-36"
      />
    ),
    // ### is a small grey label ("Solution", "Result") above the paragraph it introduces.
    h3: (props) => <h3 {...props} className="mt-10 scroll-mt-24 text-h4 text-primary first:mt-0" />,
    h4: (props) => <h4 {...props} className="mt-8 text-h4 text-primary first:mt-0" />,
    blockquote: ({ children }: { children?: ReactNode }) => <Quote>{children}</Quote>,
    hr: () => <hr className="mt-16 border-t border-secondary md:mt-24" />,
    img: makeMarkdownImage(slug),

    Section,
    Aside,
    Gallery,
    Shot: makeShot(slug),
    Note,
    Points,
    Point,
    Stats,
    Stat,
    Quote,
  };
}

export { renderAccent } from "@/components/ui/accent";
