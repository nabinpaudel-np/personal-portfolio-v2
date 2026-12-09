import ArticleCard, { FeaturedArticle } from "./ArticleCard";
import type { PostMeta } from "@/lib/content";
import Container from "@/components/layout/Container";

export default function ArticlesGrid({ posts }: { posts: PostMeta[] }) {
  const featured = posts.find((p) => p.featured);
  const rest = featured ? posts.filter((p) => p.slug !== featured.slug) : posts;
  return (
    <section className="pb-16 md:pb-24">
      <Container>
        {posts.length === 0 ? (
          <p className="border-b border-secondary py-16 text-center text-body-lg text-tertiary">No posts in this category yet.</p>
        ) : (
          <>
            {featured && <FeaturedArticle post={featured} />}
            {rest.length > 0 && (
              <>
                <h2 className="sr-only">{featured ? "More articles" : "Articles"}</h2>
                <ul>
                  {rest.map((p) => (
                    <ArticleCard key={p.slug} post={p} />
                  ))}
                </ul>
              </>
            )}
          </>
        )}
      </Container>
    </section>
  );
}
