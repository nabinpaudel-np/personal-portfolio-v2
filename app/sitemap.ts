import type { MetadataRoute } from "next";
import fs from "fs";
import path from "path";
import { getAllPosts, getAllCaseStudies } from "@/lib/content";
import { EXTENSIONS, FEATURES, SITE_URL } from "@/lib/site";

const APPS_DIR = path.join(process.cwd(), "public", "apps");

/**
 * Served at /sitemap.xml and listed in robots.txt (app/robots.ts). Pages switched off in FEATURES
 * (lib/site.ts) stay out of it.
 *
 * `lastModified` is only set where there's a real date (a post's frontmatter `date`). A deploy clones
 * the repo fresh, so file times would all read as the deploy time, and search engines learn to
 * ignore a lastmod that changes on every build.
 */

/** Every HTML page dropped into `public/apps/` (the old site's tools, served as-is at /apps/...). */
function appRoutes(): MetadataRoute.Sitemap {
  let files: string[];
  try {
    files = fs.readdirSync(APPS_DIR, { recursive: true, encoding: "utf8" });
  } catch {
    return [];
  }
  return files
    .filter((f) => f.toLowerCase().endsWith(".html"))
    .map((f) => ({
      url: `${SITE_URL}/apps/${f.split(path.sep).map(encodeURIComponent).join("/")}`,
      changeFrequency: "yearly",
      priority: 0.5,
    }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1.0 },
    { url: `${SITE_URL}/work`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/blogs`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/apps`, changeFrequency: "yearly", priority: 0.5 },
    ...(FEATURES.caseStudies
      ? [{ url: `${SITE_URL}/case-studies`, changeFrequency: "weekly" as const, priority: 0.8 }]
      : []),
    ...EXTENSIONS.filter((e) => e.page).map((e) => ({
      url: `${SITE_URL}${e.page}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    { url: `${SITE_URL}/apps/privacy-policy`, changeFrequency: "yearly", priority: 0.3 },
  ];

  const caseStudyRoutes: MetadataRoute.Sitemap = (FEATURES.caseStudies ? getAllCaseStudies() : []).map((cs) => ({
    url: `${SITE_URL}/case-studies/${cs.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const postRoutes: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${SITE_URL}/blogs/${post.slug}`,
    lastModified: post.date || undefined,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...caseStudyRoutes, ...postRoutes, ...appRoutes()];
}
