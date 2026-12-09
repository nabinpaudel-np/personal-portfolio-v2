import type { MetadataRoute } from "next";
import fs from "fs";
import path from "path";
import { getAllPosts, getAllCaseStudies } from "@/lib/content";
import { EXTENSIONS, FEATURES, SITE_URL } from "@/lib/site";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const CASES_DIR = path.join(process.cwd(), "content", "case-studies");
const APPS_DIR = path.join(process.cwd(), "public", "apps");

function mtime(filepath: string): Date {
  try {
    return fs.statSync(filepath).mtime;
  } catch {
    return new Date();
  }
}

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
      lastModified: mtime(path.join(APPS_DIR, f)),
      changeFrequency: "yearly",
      priority: 0.5,
    }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "monthly", priority: 1.0 },
    { url: `${SITE_URL}/work`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/blogs`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/apps`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    ...(FEATURES.caseStudies
      ? [{ url: `${SITE_URL}/case-studies`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 }]
      : []),
    ...EXTENSIONS.filter((e) => e.page).map((e) => ({
      url: `${SITE_URL}${e.page}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    { url: `${SITE_URL}/apps/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const caseStudyRoutes: MetadataRoute.Sitemap = (FEATURES.caseStudies ? getAllCaseStudies() : []).map((cs) => ({
    url: `${SITE_URL}/case-studies/${cs.slug}`,
    lastModified: mtime(path.join(CASES_DIR, `${cs.slug}.md`)),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const postRoutes: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${SITE_URL}/blogs/${post.slug}`,
    lastModified: mtime(path.join(POSTS_DIR, `${post.slug}.md`)),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...caseStudyRoutes, ...postRoutes, ...appRoutes()];
}
