export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://paudelnabin.com.np";

export const SITE_NAME = "Nabin Paudel";
export const SITE_TAGLINE =
  "Technical Project Manager, builder, entrepreneur and educator working across technology, business, and execution.";

/**
 * Release switches. v1 launches without case studies and without the Find Me University and
 * Education sections on /work; set these to true to bring them back in v2. Nothing is deleted:
 * - caseStudies: /case-studies and every study redirect to /work (307); they also leave the nav,
 *   the sitemap, the homepage's "Selected work" and the "Read the case studies" link on /work.
 * - findMeUniversity: its section and index entry on /work, and its row in the ventures on /about.
 * - workEducation: the "Formal education" section on /work (/about keeps its own).
 */
export const FEATURES: Record<"caseStudies" | "findMeUniversity" | "workEducation", boolean> = {
  caseStudies: false,
  findMeUniversity: false,
  workEducation: false,
};

export const NAV_LINKS: { href: string; label: string }[] = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  ...(FEATURES.caseStudies ? [{ href: "/case-studies", label: "Case studies" }] : []),
  { href: "/blogs", label: "Blog" },
];

/**
 * The small tools from the old site: plain HTML pages in public/apps/, not Next routes, so link
 * them with <a>, not next/link. Listed on /apps (app/apps/page.tsx, which picks each one's icon by
 * `slug`) and in the footer. Each tool's own footer repeats this list.
 */
export const MINI_APPS = [
  {
    slug: "qr",
    href: "/apps/qrcode-generator/getqrcode.html",
    label: "QR code generator",
    description: "Turn any link into a QR code and download it as an image or a PDF. Unlimited, and the codes never expire.",
    meta: "PNG · JPG · SVG · PDF",
  },
  {
    slug: "counter",
    href: "/apps/character-counter/counter.html",
    label: "Character counter",
    description: "Count characters, words and sentences as you type, in any language. Your text stays in your browser.",
    meta: "Characters · Words · Sentences",
  },
  {
    slug: "calculator",
    href: "/apps/calculator/simple-calculator.html",
    label: "Calculator",
    description: "A simple calculator for quick sums, on screen or from your keyboard.",
    meta: "Keyboard friendly",
  },
] as const;

/**
 * Chrome extensions (source in extensions/, see extensions/README.md). An extension shows on /apps
 * once it has a `page` on this site or a Chrome Web Store link in `storeUrl`; with neither it stays
 * hidden, so there's never a dead link. Until `storeUrl` is set, its page says "Coming soon".
 */
export const EXTENSIONS: {
  slug: "color-picker" | "character-counter" | "prompt-polish";
  label: string;
  description: string;
  /** Its page on this site, e.g. "/apps/handoff-color-picker"; "" for none. */
  page: string;
  storeUrl: string;
}[] = [
  {
    slug: "color-picker",
    label: "Handoff Color Picker",
    description: "Pick any color on a web page with a zoomed loupe and copy it as HEX, RGB or HSL. Keeps your recent picks.",
    page: "/apps/handoff-color-picker",
    storeUrl: "https://chromewebstore.google.com/detail/handoff-color-picker/hpghilbloekpphbpmmbbckfjnfgkimof",
  },
  {
    slug: "prompt-polish",
    label: "Prompt Polish & Token Saver",
    description: "Turn rough prompts into clear, structured ones and trim filler from long ones, on ChatGPT, Claude, Gemini, Perplexity and DeepSeek.",
    page: "/apps/prompt-polish",
    storeUrl: "https://chromewebstore.google.com/detail/prompt-polish-token-saver/noljeeoohklfmgpjmnhonnakcobeanmn",
  },
  {
    slug: "character-counter",
    label: "Character Counter",
    description: "Hover over any part of a web page to count its characters, words, sentences and reading time.",
    page: "",
    storeUrl: "",
  },
];

/** The extensions listed on /apps. */
export const LISTED_EXTENSIONS = EXTENSIONS.filter((e) => e.page || e.storeUrl);

export const LINKEDIN_URL = "https://www.linkedin.com/in/innabinpaudel/";

/** Every "Let's talk" button. LinkedIn is the one live channel; swap in a mailto: link once there is a public email. Opens in a new tab. */
export const CONTACT_HREF = LINKEDIN_URL;

/**
 * Public channels. Entries with an empty `href` are hidden everywhere until a
 * real URL is filled in (no dead "#" links).
 */
export const CHANNELS: { label: string; href: string }[] = [
  { label: "LinkedIn", href: LINKEDIN_URL },
  { label: "Instagram", href: "https://instagram.com/nabin.tech" },
  { label: "GitHub", href: "" },
  { label: "YouTube", href: "" },
  { label: "Email", href: "" },
];

export const LIVE_CHANNELS = CHANNELS.filter((c) => c.href);
