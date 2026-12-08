export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://paudelnabin.com.np";

export const SITE_NAME = "Nabin Paudel";
export const SITE_TAGLINE =
  "Technical Project Manager, builder, entrepreneur and educator working across technology, business, and execution.";

export const NAV_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case studies" },
  { href: "/blogs", label: "Blog" },
] as const;

export const CONTACT_HREF = "/services#inquiry-station";
export const LINKEDIN_URL = "https://www.linkedin.com/in/innabinpaudel/";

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
