import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPostBySlug } from "@/lib/content";
import { mdxComponents, mdxOptions } from "@/components/mdx";
import ArticleHero from "@/components/blog/ArticleHero";
import NextReads from "@/components/blog/NextReads";
import NewsletterBox from "@/components/blog/NewsletterBox";
import Container from "@/components/layout/Container";

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  const m = post.meta;
  return {
    title: m.title,
    description: m.excerpt,
    openGraph: {
      title: m.title,
      description: m.excerpt,
      type: "article",
      publishedTime: m.date,
      tags: m.tags,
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
        <Container className="lg:grid lg:grid-cols-12 lg:gap-x-6">
          {/* Body column lines up with the meta row's second column. */}
          <div className="prose max-w-3xl min-w-0 md:prose-lg lg:col-span-7 lg:col-start-4">
            <MDXRemote source={post.content} components={mdxComponents} options={mdxOptions} />
          </div>
        </Container>
      </article>

      <NextReads posts={next} />
      <NewsletterBox />
    </main>
  );
}
