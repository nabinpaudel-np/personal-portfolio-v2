import type { Metadata, Viewport } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import IntroLoader from "@/components/layout/IntroLoader";
import { RouteProvider } from "@/providers/route-provider";
import { SITE_URL, SITE_NAME, SITE_TAGLINE } from "@/lib/site";
import { DARK_CLASS, THEME_SCRIPT } from "@/lib/theme";
// Headings & brand: Plus Jakarta Sans 600/700 · UI, body & mockups: Inter 400/500/600 ·
// IDs, dates & captions: JetBrains Mono 400/500. Self-hosted; latin subset loads on demand.
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/700-italic.css"; // accent words in blog headlines; only downloads where used
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Technical PM & Builder`,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_TAGLINE,
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  // Dark default = neutral-950 (bg-primary); meta tags can't read CSS variables. ThemeToggle
  // re-syncs it to the live bg-primary when the theme changes.
  themeColor: "#0b0f17",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={DARK_CLASS} suppressHydrationWarning>
      <head>
        {/* Constant string from lib/theme.ts (no user input). Applies a saved light choice before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="bg-primary text-primary antialiased selection:bg-accent selection:text-on-accent">
        {/* First in <body> so its script runs before anything paints. Only shows on "/". */}
        <IntroLoader />
        <RouteProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-ui focus:font-semibold focus:text-on-accent"
          >
            Skip to content
          </a>
          <Header />
          <div id="main">{children}</div>
          <Footer />
        </RouteProvider>
      </body>
    </html>
  );
}
