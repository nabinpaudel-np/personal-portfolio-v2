import Link from "next/link";
import { ArrowRight } from "@untitledui/icons";
import Container from "@/components/layout/Container";
import type { PostMeta } from "@/lib/content";
import ArticleCard from "./ArticleCard";

export default function NextReads({ posts }: { posts: PostMeta[] }) {
  if (posts.length === 0) return null;
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-h2 text-primary">Keep reading</h2>
          <Link
            href="/blogs"
            className="inline-flex items-center gap-1 text-ui text-primary underline decoration-border-primary underline-offset-4 outline-brand hover:decoration-fg-primary focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            All posts
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <ul className="mt-10 border-t border-primary md:mt-14">
          {posts.slice(0, 2).map((p) => (
            <ArticleCard key={p.slug} post={p} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
