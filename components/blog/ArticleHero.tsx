import Image from "next/image";
import { ArrowLeft } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import Container from "@/components/layout/Container";
import type { PostMeta } from "@/lib/content";

export default function ArticleHero({ post }: { post: PostMeta }) {
  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const topics = post.tags.filter((t) => t !== post.category);

  return (
    <section className="pt-10 pb-12 md:pt-16 md:pb-16">
      <Container>
        <Button href="/blogs" size="md" color="link-gray" iconLeading={<ArrowLeft data-icon />}>
          All posts
        </Button>

        <p className="mt-10 font-mono text-xs text-quaternary">{post.category}</p>
        <h1 className="mt-5 max-w-5xl text-[40px] leading-[1.02] font-bold tracking-display text-balance text-primary sm:text-[56px] xl:text-[64px]">
          {post.title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg text-pretty text-tertiary md:text-xl">{post.excerpt}</p>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-primary pt-5 md:mt-12 md:grid-cols-4">
          <div>
            <dt className="font-mono text-xs text-quaternary">Written by</dt>
            <dd className="mt-2 flex items-center gap-2.5 text-md text-primary">
              <span className="relative size-8 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                <Image src="/NabinPaudel.jpg" alt="" fill sizes="32px" className="object-cover object-[50%_20%]" />
              </span>
              Nabin Paudel
            </dd>
          </div>
          <div>
            <dt className="font-mono text-xs text-quaternary">Published</dt>
            <dd className="mt-2 text-md text-primary">
              <time dateTime={post.date}>{formattedDate}</time>
            </dd>
          </div>
          <div>
            <dt className="font-mono text-xs text-quaternary">Reading time</dt>
            <dd className="mt-2 text-md text-primary">{post.readTime}</dd>
          </div>
          {topics.length > 0 && (
            <div>
              <dt className="font-mono text-xs text-quaternary">Topics</dt>
              <dd className="mt-2 text-md text-primary">{topics.join(" · ")}</dd>
            </div>
          )}
        </dl>

        {post.coverImage && (
          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-3xl bg-neutral-100 md:mt-12">
            <Image src={post.coverImage} alt="" fill priority sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover" />
          </div>
        )}
      </Container>
    </section>
  );
}
