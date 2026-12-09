import fs from "node:fs";
import path from "node:path";

/**
 * Build-time lookups for media dropped into `public/`. Server only.
 *
 * Names and extensions match case-insensitively (cameras and phones save `.JPG`), and
 * the returned URL keeps the file's real spelling, so it resolves on case-sensitive hosts too.
 */

export const IMAGE_EXT = ["jpg", "jpeg", "png", "webp", "avif", "gif"];
export const VIDEO = [
  { ext: "webm", type: "video/webm" },
  { ext: "mp4", type: "video/mp4" },
];

const PUBLIC = path.join(process.cwd(), "public");

function toUrl(dir: string, file: string) {
  return "/" + [...dir.split("/").filter(Boolean), file].map(encodeURIComponent).join("/");
}

function listDir(dir: string) {
  try {
    return fs.readdirSync(path.join(PUBLIC, dir));
  } catch {
    return [];
  }
}

/** Every `public/<dir>/<name>.<ext>` that exists, in the order of `exts`. */
export function findPublicFiles(dir: string, name: string, exts: string[]): { url: string; ext: string }[] {
  const files = listDir(dir);
  const want = name.toLowerCase();
  const hits: { url: string; ext: string }[] = [];
  for (const ext of exts) {
    const file = files.find((f) => {
      const e = path.extname(f);
      return e.slice(1).toLowerCase() === ext && f.slice(0, -e.length).toLowerCase() === want;
    });
    if (file) hits.push({ url: toUrl(dir, file), ext });
  }
  return hits;
}

/** First `public/<dir>/<name>.<ext>` that exists (by `exts` order), or null. */
export function findPublicFile(dir: string, name: string, exts: string[] = IMAGE_EXT): string | null {
  return findPublicFiles(dir, name, exts)[0]?.url ?? null;
}

/** Exact file name (`photo.JPG`) in `public/<dir>`, matched case-insensitively. */
export function findPublicFileByName(dir: string, fileName: string): string | null {
  const want = fileName.toLowerCase();
  const file = listDir(dir).find((f) => f.toLowerCase() === want);
  return file ? toUrl(dir, file) : null;
}

/** GIFs (may be animated) and SVGs skip the optimizer: it would flatten or refuse them. */
export const isPassThrough = (url: string) => /\.(gif|svg)$/i.test(url.split(/[?#]/)[0]);

export type ImageSize = { width: number; height: number };

/**
 * Intrinsic size of a local image (`/case-studies/x/shot.png`), as displayed — for next/image's
 * `width`/`height`, which reserve the right space so nothing jumps while it loads.
 * Reads the file header: PNG, GIF, JPEG (honouring the camera's rotation flag) and WebP.
 * Anything else (AVIF, SVG, remote URLs, missing files) → null.
 */
export function publicImageSize(url: string): ImageSize | null {
  if (!url.startsWith("/")) return null;
  try {
    const file = path.join(PUBLIC, decodeURIComponent(url.split(/[?#]/)[0]));
    if (!file.startsWith(PUBLIC + path.sep)) return null;
    return readImageSize(fs.readFileSync(file));
  } catch {
    return null;
  }
}

function readImageSize(b: Buffer): ImageSize | null {
  const size = (width: number, height: number) => (width > 0 && height > 0 ? { width, height } : null);

  if (b.readUInt32BE(0) === 0x89504e47) return size(b.readUInt32BE(16), b.readUInt32BE(20)); // PNG: IHDR
  if (b.toString("ascii", 0, 3) === "GIF") return size(b.readUInt16LE(6), b.readUInt16LE(8));

  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
    const chunk = b.toString("ascii", 12, 16);
    if (chunk === "VP8X") return size(1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)); // extended / animated
    if (chunk === "VP8 ") return size(b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff); // lossy
    if (chunk === "VP8L") {
      const bits = b.readUInt32LE(21); // lossless: 14-bit width-1, then height-1
      return size((bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1);
    }
    return null;
  }

  if (b[0] === 0xff && b[1] === 0xd8) {
    // JPEG: walk the segments to the frame header (SOFn); note the EXIF rotation on the way.
    let orientation = 1;
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) return null;
      const marker = b[i + 1];
      if (marker === 0xff) {
        i += 1; // fill byte
        continue;
      }
      if (marker === 0xe1) orientation = exifOrientation(b, i) ?? orientation;
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        const height = b.readUInt16BE(i + 5);
        const width = b.readUInt16BE(i + 7);
        // 5–8 = turned 90°; the optimizer (and browsers) display it upright, so swap.
        return orientation >= 5 ? size(height, width) : size(width, height);
      }
      i += 2 + b.readUInt16BE(i + 2);
    }
  }
  return null;
}

/** Orientation tag (0x0112) from a JPEG APP1 "Exif" segment starting at `at`. */
function exifOrientation(b: Buffer, at: number): number | null {
  if (b.toString("ascii", at + 4, at + 10) !== "Exif\0\0") return null;
  const tiff = at + 10;
  const le = b.toString("ascii", tiff, tiff + 2) === "II";
  const u16 = (o: number) => (le ? b.readUInt16LE(o) : b.readUInt16BE(o));
  const u32 = (o: number) => (le ? b.readUInt32LE(o) : b.readUInt32BE(o));
  const ifd = tiff + u32(tiff + 4);
  for (let k = 0, n = u16(ifd); k < n; k++) {
    const entry = ifd + 2 + k * 12;
    if (u16(entry) === 0x0112) return u16(entry + 8);
  }
  return null;
}

