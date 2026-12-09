import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@untitledui/icons";
import type { PostMeta } from "@/lib/content";

export function formatPostDate(date: string) {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

const titleLink =
  "decoration-accent decoration-[3px] underline-offset-[6px] outline-brand group-hover:underline after:absolute after:inset-0 focus-visible:outline-2";

const arrowClass =
  "text-fg-quaternary transition duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-fg-brand-primary";

function Meta({ post }: { post: PostMeta }) {
  return (
    <p className="font-mono text-meta text-quaternary">
      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
      <span aria-hidden> · </span>
      {post.readTime} read
    </p>
  );
}

/** Editorial index row: meta, title (orange underline on hover), excerpt, arrow. Whole row is the link. */
export default function ArticleCard({ post }: { post: PostMeta }) {
  return (
    <li className="group relative border-b border-secondary">
      <article className="grid gap-4 py-8 md:grid-cols-12 md:gap-6 md:py-10">
        <div className="flex items-start justify-between gap-4 md:col-span-3 md:block">
          <div>
            <p className="font-mono text-meta text-secondary">{post.category}</p>
            <div className="mt-1.5">
              <Meta post={post} />
            </div>
          </div>
          <ArrowUpRight aria-hidden className={`size-6 shrink-0 md:hidden ${arrowClass}`} />
          {post.coverImage && (
            <div className="relative mt-5 hidden aspect-[4/3] overflow-hidden rounded-3xl bg-secondary md:block">
              <Image src={post.coverImage} alt="" fill sizes="(min-width: 1280px) 280px, 25vw" className="object-cover" />
            </div>
          )}
        </div>

        <div className="md:col-span-8">
          <h3 className="text-h3 text-balance text-primary">
            <Link href={`/blogs/${post.slug}`} className={titleLink}>
              {post.title}
            </Link>
          </h3>
          <p className="mt-3 line-clamp-3 max-w-[65ch] text-body text-tertiary">{post.excerpt}</p>
        </div>

        <div className="hidden justify-end md:col-span-1 md:flex">
          <ArrowUpRight aria-hidden className={`size-7 ${arrowClass}`} />
        </div>
      </article>
    </li>
  );
}

/** Featured post: large two-column feature opening the list. */
export function FeaturedArticle({ post }: { post: PostMeta }) {
  return (
    <article className="group relative grid gap-8 border-b border-secondary py-10 md:py-14 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7">
        <p className="font-mono text-meta text-quaternary">
          <span className="text-brand-secondary">Featured</span>
          <span aria-hidden> — </span>
          {post.category}
        </p>
        <h2 className="mt-4 text-h2 text-balance text-primary">
          <Link href={`/blogs/${post.slug}`} className={titleLink}>
            {post.title}
          </Link>
        </h2>
      </div>

      <div className="flex flex-col lg:col-span-5 lg:pt-8">
        {post.coverImage && (
          <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-3xl bg-secondary">
            <Image src={post.coverImage} alt="" fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
          </div>
        )}
        <p className="text-body-lg max-w-[65ch] text-pretty text-tertiary">{post.excerpt}</p>
        <div className="mt-6 flex items-center justify-between gap-4 border-t border-secondary pt-4">
          <Meta post={post} />
          <span className="inline-flex items-center gap-1 text-ui text-primary">
            Read article
            <ArrowUpRight aria-hidden className={`size-5 ${arrowClass}`} />
          </span>
        </div>
      </div>
    </article>
  );
}
