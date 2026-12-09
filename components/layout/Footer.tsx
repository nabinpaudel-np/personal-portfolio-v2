import Link from "next/link";
import { ArrowUpRight } from "@untitledui/icons";
import { CONTACT_HREF, LIVE_CHANNELS, MINI_APPS, NAV_LINKS, SITE_TAGLINE } from "@/lib/site";
import Container from "./Container";

const linkClass =
  "text-ui text-secondary underline-offset-4 outline-brand hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2";
const labelClass = "font-mono text-meta text-quaternary";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary">
      <Container className="pt-16 md:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 border-t border-secondary pt-8 sm:grid-cols-4 lg:grid-cols-12">
          <div className="col-span-2 sm:col-span-4 lg:col-span-4">
            <Link href="/" aria-label="Nabin Paudel — home" className="font-display text-h2 outline-brand focus-visible:outline-2 focus-visible:outline-offset-4">
              NABIN
              <br />
              PAUDEL<span className="text-accent">.</span>
            </Link>
            <p className="mt-5 max-w-sm text-body text-tertiary">{SITE_TAGLINE}</p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-5">
            <p className={labelClass}>Pages</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/" className={linkClass}>
                  Home
                </Link>
              </li>
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Plain HTML pages in public/apps/, so <a>, not <Link>. */}
          <nav aria-label="Free tools" className="lg:col-span-2">
            <p className={labelClass}>Free tools</p>
            <ul className="mt-4 space-y-2.5">
              {MINI_APPS.map((app) => (
                <li key={app.href}>
                  <a href={app.href} className={linkClass}>
                    {app.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/apps" className={linkClass}>
                  All tools
                </Link>
              </li>
              <li>
                <Link href="/apps/privacy-policy" className={linkClass}>
                  Privacy policy
                </Link>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <p className={labelClass}>Elsewhere</p>
            <ul className="mt-4 space-y-2.5">
              {LIVE_CHANNELS.map((c) => (
                <li key={c.label}>
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className={`${linkClass} inline-flex items-center gap-1`}>
                    {c.label}
                    <ArrowUpRight className="size-4 text-quaternary" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className={labelClass}>Contact</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href={CONTACT_HREF} target="_blank" rel="noopener noreferrer" className={`${linkClass} text-primary underline decoration-accent decoration-2`}>
                  Start a project
                </Link>
              </li>
              <li className="text-body text-tertiary">Kathmandu, Nepal</li>
              <li className="text-body text-tertiary">Working globally</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between gap-4 border-t border-secondary py-6 font-mono text-meta text-quaternary md:mt-20">
          <p>© {new Date().getFullYear()} Nabin Paudel</p>
          <a href="#main" className="outline-brand hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2">
            Back to top ↑
          </a>
        </div>
      </Container>
    </footer>
  );
}
