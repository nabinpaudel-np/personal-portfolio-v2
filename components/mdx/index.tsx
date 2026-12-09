import type { MDXComponents } from "mdx/types";
import type { MDXRemoteProps } from "next-mdx-remote/rsc";
import Link from "next/link";
import ContentImage from "@/components/ui/ContentImage";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";

/** GFM (tables, strikethrough) + heading ids for in-page links. */
export const mdxOptions: MDXRemoteProps["options"] = {
  mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] },
};

/**
 * Body copy and lists come from the `prose` class (styles/typography.css).
 * The elements that carry the editorial look are rendered `not-prose` and styled
 * here, because the vendor prose rules are unlayered and would beat utilities.
 */
const linkClass =
  "not-prose font-medium text-primary underline decoration-accent decoration-2 underline-offset-4 outline-brand hover:decoration-fg-primary focus-visible:outline-2 focus-visible:outline-offset-2";

export const mdxComponents: MDXComponents = {
  // The post title is the page H1, so article headings step down a role: h2 → H3, h3 → H4 (docs/design-system.md).
  h2: (props) => (
    <h2
      {...props}
      className="not-prose mt-14 mb-5 scroll-mt-24 text-h3 text-balance text-primary first:mt-0"
    />
  ),
  h3: (props) => (
    <h3
      {...props}
      className="not-prose mt-10 mb-3 scroll-mt-24 text-h4 text-primary first:mt-0"
    />
  ),
  a: ({ href, children, ...rest }) => {
    const isInternal = href?.startsWith("/") || href?.startsWith("#");
    if (isInternal && href) {
      return (
        <Link href={href} className={linkClass}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest} className={linkClass}>
        {children}
      </a>
    );
  },
  blockquote: (props) => (
    <blockquote
      {...props}
      className="not-prose my-10 border-l-2 border-accent pl-6 text-body-lg font-medium text-pretty text-primary [&_p+p]:mt-3 [&_strong]:font-semibold"
    />
  ),
  img: ({ src, alt }) =>
    typeof src === "string" && src ? (
      <ContentImage
        src={src}
        alt={alt ?? ""}
        sizes="(min-width: 1024px) 768px, 100vw"
        className="not-prose my-10 rounded-3xl"
      />
    ) : null,
  hr: () => <hr className="not-prose my-12 border-t border-secondary" />,
  pre: (props) => (
    <pre
      {...props}
      className="not-prose my-8 overflow-x-auto rounded-lg border border-secondary bg-secondary p-5 font-mono text-ui text-primary [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-[1em] [&_code]:font-normal [&_code]:text-inherit"
    />
  ),
  code: (props) => (
    <code
      {...props}
      className="not-prose rounded-sm bg-secondary px-1.5 py-0.5 font-mono text-[0.875em] break-words text-primary"
    />
  ),
  table: (props) => (
    <div className="not-prose my-10 overflow-x-auto border-t border-primary">
      <table
        {...props}
        className="w-full min-w-[32rem] border-collapse text-left text-body text-tertiary [&_td]:border-t [&_td]:border-secondary [&_td]:py-4 [&_td]:pr-6 [&_td]:align-top [&_th]:py-3 [&_th]:pr-6 [&_th]:font-mono [&_th]:text-meta [&_th]:text-quaternary"
      />
    </div>
  ),
};
