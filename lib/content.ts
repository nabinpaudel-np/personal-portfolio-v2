import fs from "fs";
import path from "path";
import matter from "gray-matter";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const CASES_DIR = path.join(process.cwd(), "content", "case-studies");

export type PostMeta = {
  slug: string;
  /** Plain title: lists, cards, the browser tab and social previews. */
  title: string;
  /** Title as set on the post's title card. Wrap words in *asterisks* for accent italic. Falls back to title. */
  headline: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  tags: string[];
  coverImage: string;
  featured?: boolean;
};

/**
 * Case study frontmatter. The full authoring guide is docs/case-studies.md.
 * Older studies (obstacle / resolution, no headline) still render.
 */
export type CaseStudyMeta = {
  slug: string;
  /** Short name for lists, the browser tab and "Next case study". */
  title: string;
  /** Hero statement. Wrap words in *asterisks* to set them in the accent colour. Falls back to title. */
  headline: string;
  /** "Project overview" paragraph beside the headline; also the meta description. */
  summary: string;
  client: string;
  industry: string;
  role: string;
  platforms: string;
  scope: string;
  status: string;
  year: string;
  /** Image file in public/case-studies/<slug>/ (or a full path) for social cards. */
  cover: string;
  /**
   * Where the cover is cropped on its card on /case-studies: a CSS object-position such as
   * "top" (default, suits app screenshots), "center", "bottom" or "50% 85%".
   */
  coverPosition: string;
  /**
   * Optional `facts:` map (label: value, in order). When set, it replaces the default facts
   * row under the hero (Client, Industry, Role, Platforms, Scope, Year).
   */
  facts: { label: string; value: string }[];
  tags: string[];
  /** Lower comes first in lists. Studies without one follow, alphabetically. */
  order: number;
  obstacle: string;
  resolution: string;
};

/** Markdown files in a folder; names starting with "_" (templates, drafts) are skipped. */
function readDir(dir: string) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".md") && !f.startsWith("_"));
}

function toPostMeta(filename: string, data: Record<string, unknown>): PostMeta {
  return {
    slug: filename.replace(/\.md$/, ""),
    title: String(data.title ?? ""),
    headline: String(data.headline ?? "") || String(data.title ?? ""),
    category: String(data.category ?? "Uncategorized"),
    date: String(data.date ?? ""),
    readTime: String(data.readTime ?? "5 min"),
    excerpt: String(data.excerpt ?? ""),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    coverImage: String(data.coverImage ?? ""),
    featured: Boolean(data.featured),
  };
}

function toCaseMeta(filename: string, data: Record<string, unknown>): CaseStudyMeta {
  const str = (v: unknown) => (v == null ? "" : String(v));
  const title = str(data.title);
  const order = Number(data.order);
  return {
    slug: filename.replace(/\.md$/, ""),
    title,
    headline: str(data.headline) || title,
    summary: str(data.summary),
    client: str(data.client),
    industry: str(data.industry),
    role: str(data.role),
    platforms: str(data.platforms),
    scope: str(data.scope),
    status: str(data.status),
    year: str(data.year),
    cover: str(data.cover ?? data.coverImage),
    coverPosition: str(data.coverPosition),
    facts:
      data.facts && typeof data.facts === "object" && !Array.isArray(data.facts)
        ? Object.entries(data.facts)
            .map(([label, value]) => ({ label, value: str(value) }))
            .filter((f) => f.value)
        : [],
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    order: Number.isFinite(order) ? order : Number.POSITIVE_INFINITY,
    obstacle: str(data.obstacle),
    resolution: str(data.resolution),
  };
}

export function getAllPosts(): PostMeta[] {
  const files = readDir(POSTS_DIR);
  const posts = files.map((f) => {
    const raw = fs.readFileSync(path.join(POSTS_DIR, f), "utf8");
    const { data } = matter(raw);
    return toPostMeta(f, data);
  });
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): { meta: PostMeta; content: string } | null {
  const file = path.join(POSTS_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return { meta: toPostMeta(`${slug}.md`, data), content };
}

export function getAllCaseStudies(): CaseStudyMeta[] {
  const files = readDir(CASES_DIR);
  return files
    .map((f) => {
      const raw = fs.readFileSync(path.join(CASES_DIR, f), "utf8");
      const { data } = matter(raw);
      return toCaseMeta(f, data);
    })
    .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
}

export function getCaseStudyBySlug(slug: string): { meta: CaseStudyMeta; content: string } | null {
  if (slug.startsWith("_")) return null;
  const file = path.join(CASES_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return { meta: toCaseMeta(`${slug}.md`, data), content };
}