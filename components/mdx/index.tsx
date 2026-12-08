import type { MDXComponents } from "mdx/types";
import type { MDXRemoteProps } from "next-mdx-remote/rsc";
import Link from "next/link";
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
  "not-prose font-medium text-primary underline decoration-brand-500 decoration-2 underline-offset-4 outline-brand hover:decoration-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2";

export const mdxComponents: MDXComponents = {
  h2: (props) => (
    <h2
      {...props}
      className="not-prose mt-14 mb-5 scroll-mt-24 text-display-xs font-bold tracking-display text-balance text-primary first:mt-0 md:text-display-sm"
    />
  ),
  h3: (props) => (
    <h3
      {...props}
      className="not-prose mt-10 mb-3 scroll-mt-24 text-xl font-semibold tracking-display text-primary first:mt-0 md:text-2xl"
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
      className="not-prose my-10 border-l-2 border-brand-500 pl-6 text-xl font-medium text-pretty text-primary [&_p+p]:mt-3 [&_strong]:font-bold"
    />
  ),
  // eslint-disable-next-line @next/next/no-img-element -- markdown images carry their own alt
  img: (props) => <img {...props} className="not-prose my-10 w-full rounded-3xl" />,
  hr: () => <hr className="not-prose my-12 border-t border-secondary" />,
  pre: (props) => (
    <pre
      {...props}
      className="not-prose my-8 overflow-x-auto rounded-lg bg-neutral-950 p-5 font-mono text-sm leading-6 text-neutral-100 [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-[1em] [&_code]:font-normal [&_code]:text-inherit"
    />
  ),
  code: (props) => (
    <code
      {...props}
      className="not-prose rounded-sm bg-secondary px-1.5 py-0.5 font-mono text-[0.875em] font-medium break-words text-primary"
    />
  ),
  table: (props) => (
    <div className="not-prose my-10 overflow-x-auto border-t border-primary">
      <table
        {...props}
        className="w-full min-w-[32rem] border-collapse text-left text-md text-tertiary [&_td]:border-t [&_td]:border-secondary [&_td]:py-4 [&_td]:pr-6 [&_td]:align-top [&_th]:py-3 [&_th]:pr-6 [&_th]:font-mono [&_th]:text-xs [&_th]:font-normal [&_th]:text-quaternary"
      />
    </div>
  ),
};
