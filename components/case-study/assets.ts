import path from "node:path";
import { findPublicFile, findPublicFileByName } from "@/lib/media";

const EXTENSIONS = ["png", "jpg", "jpeg", "webp", "avif", "gif", "svg"];

export type Asset = {
  /** Public URL, or null when the file hasn't been added yet. */
  url: string | null;
  /** What the author should name the file — shown on placeholders in development. */
  name: string;
};

/**
 * Resolve an image named in a case study.
 *
 * - `home-today`      → public/case-studies/<slug>/home-today.(png|jpg|jpeg|webp|avif|gif|svg)
 * - `home-today.png`  → that exact file in the same folder
 * - `/anything.jpg`   → a path from public/ as-is
 *
 * Runs at build time (server only), so dropping a file in the folder is enough.
 */
export function resolveAsset(slug: string, src: string): Asset {
  // Matching is case-insensitive (`.JPG` works) and URLs keep the file's real spelling — lib/media.ts.
  if (src.startsWith("/")) {
    return { url: findPublicFileByName(path.posix.dirname(src), path.posix.basename(src)), name: src };
  }

  const dir = `case-studies/${slug}`;
  if (path.extname(src)) return { url: findPublicFileByName(dir, src), name: src };

  const url = findPublicFile(dir, src, EXTENSIONS);
  return { url, name: url ? decodeURIComponent(path.posix.basename(url)) : `${src}.png / .jpg` };
}
