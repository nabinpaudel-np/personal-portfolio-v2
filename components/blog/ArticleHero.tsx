import Image from "next/image";
import { ArrowLeft } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import Container from "@/components/layout/Container";
import { renderAccent } from "@/components/ui/accent";
import type { PostMeta } from "@/lib/content";
import { SITE_NAME } from "@/lib/site";

/**
 * Blog post opener, laid out like a talk's title slide but straight on the page (no card):
 * the category in brackets and the headline, then the author's photo and name set large.
 * Words in *asterisks* in the post's `headline` are set in accent italic.
 * Date, reading time and topics sit beside the body (ArticleFacts, below).
 */
export default function ArticleHero({ post }: { post: PostMeta }) {
  const [firstName, ...lastName] = SITE_NAME.split(" ");

  return (
    <section className="pt-6 pb-10 md:pt-10 md:pb-14">
      <Container>
        <Button href="/blogs" size="md" color="link-gray" iconLeading={<ArrowLeft data-icon />}>
          All posts
        </Button>

        <header className="mt-8 flex flex-col gap-14 md:mt-12 md:gap-20 lg:gap-24">
          <div className="max-w-4xl">
            <p className="text-ui text-tertiary">({post.category})</p>
            <h1 className="mt-3 text-hero text-balance text-primary">
              {renderAccent(post.headline, "italic text-accent")}
            </h1>
          </div>

          {/* Photo and name share a height: the frame's width is 2.88× the name's size (two lines at
              line-height 1.2 = 2.4em tall; 6:5 frame → 2.4 × 1.2 wide), so it tracks the fluid token. */}
          <div className="flex items-end gap-3 sm:gap-5 lg:gap-6">
            <span className="relative aspect-[6/5] w-[calc(var(--text-h2)*2.88)] shrink-0 overflow-clip rounded-2xl bg-tertiary">
              <Image
                src="/NabinPaudel.jpg"
                alt=""
                fill
                priority
                // Zoomed 1.7× to a head-and-shoulders crop, so request ~1.7× the frame width.
                sizes="200px"
                className="scale-[1.7] object-cover object-[50%_18%] [transform-origin:52%_28%]"
              />
            </span>
            <p className="font-display text-h2 text-primary">
              <span className="sr-only">Written by </span>
              {firstName}
              <br />
              {lastName.join(" ")}
            </p>
          </div>
        </header>

        {post.coverImage && (
          <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-3xl bg-secondary md:mt-8">
            <Image src={post.coverImage} alt="" fill sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover" />
          </div>
        )}
      </Container>
    </section>
  );
}

/**
 * The post's facts, beside the body: a ruled row above it on small screens, a sticky
 * left rail from lg (the three columns the body column leaves free).
 */
export function ArticleFacts({ post }: { post: PostMeta }) {
  const date = new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  const topics = post.tags.filter((t) => t !== post.category);

  return (
    <dl className="mb-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-primary pt-5 sm:grid-cols-3 lg:sticky lg:top-24 lg:mb-0 lg:grid-cols-1 lg:gap-y-6 lg:pr-6">
      <div>
        <dt className="font-mono text-meta text-quaternary">Published</dt>
        <dd className="mt-1.5 text-body text-primary">
          <time dateTime={post.date}>{date}</time>
        </dd>
      </div>
      <div>
        <dt className="font-mono text-meta text-quaternary">Reading time</dt>
        <dd className="mt-1.5 text-body text-primary">{post.readTime}</dd>
      </div>
      {topics.length > 0 && (
        <div className="col-span-2 sm:col-span-1">
          <dt className="font-mono text-meta text-quaternary">Topics</dt>
          <dd className="mt-1.5 text-body text-primary">{topics.join(" · ")}</dd>
        </div>
      )}
    </dl>
  );
}
