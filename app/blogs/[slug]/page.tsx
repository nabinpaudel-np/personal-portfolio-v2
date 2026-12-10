import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPostBySlug } from "@/lib/content";
import { mdxComponents, mdxOptions } from "@/components/mdx";
import ArticleHero, { ArticleFacts } from "@/components/blog/ArticleHero";
import NextReads from "@/components/blog/NextReads";
import NewsletterBox from "@/components/blog/NewsletterBox";
import Container from "@/components/layout/Container";

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  const m = post.meta;
  // A page's openGraph replaces the site's, so keep the site's share image (app/opengraph-image.jpg).
  const siteImages = (await parent).openGraph?.images ?? [];
  return {
    title: m.title,
    description: m.excerpt,
    openGraph: {
      title: m.title,
      description: m.excerpt,
      type: "article",
      publishedTime: m.date,
      tags: m.tags,
      images: siteImages,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const allPosts = getAllPosts();
  const next = allPosts.filter((p) => p.slug !== post.meta.slug).slice(0, 2);

  return (
    <main className="w-full bg-primary">
      <ArticleHero post={post.meta} />

      <article className="pb-16 md:pb-24">
        <Container className="lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-6">
          <aside aria-label="About this post" className="lg:col-span-3 lg:self-stretch">
            <ArticleFacts post={post.meta} />
          </aside>
          <div className="prose max-w-3xl min-w-0 md:prose-lg lg:col-span-7 lg:col-start-4">
            {post.meta.excerpt && (
              <p className="not-prose mb-10 max-w-[65ch] text-body-lg text-pretty text-secondary">{post.meta.excerpt}</p>
            )}
            <MDXRemote source={post.content} components={mdxComponents} options={mdxOptions} />
          </div>
        </Container>
      </article>

      <NextReads posts={next} />
      <NewsletterBox />
    </main>
  );
}
