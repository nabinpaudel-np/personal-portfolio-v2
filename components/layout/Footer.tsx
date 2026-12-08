import Link from "next/link";
import { ArrowUpRight } from "@untitledui/icons";
import { CONTACT_HREF, LIVE_CHANNELS, NAV_LINKS, SITE_TAGLINE } from "@/lib/site";
import Container from "./Container";

const linkClass =
  "text-md text-neutral-300 underline-offset-4 outline-brand hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2";
const labelClass = "font-mono text-xs text-neutral-500";

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-white">
      <Container className="pt-16 md:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 border-t border-white/15 pt-8 sm:grid-cols-3 lg:grid-cols-12">
          <div className="col-span-2 sm:col-span-3 lg:col-span-5">
            <Link href="/" aria-label="Nabin Paudel — home" className="font-poster text-[40px] leading-[0.9] outline-brand focus-visible:outline-2 focus-visible:outline-offset-4 md:text-[56px]">
              NABIN
              <br />
              PAUDEL<span className="text-brand-500">.</span>
            </Link>
            <p className="mt-5 max-w-sm text-md text-neutral-400">{SITE_TAGLINE}</p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-7">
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

          <div className="lg:col-span-2">
            <p className={labelClass}>Elsewhere</p>
            <ul className="mt-4 space-y-2.5">
              {LIVE_CHANNELS.map((c) => (
                <li key={c.label}>
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className={`${linkClass} inline-flex items-center gap-1`}>
                    {c.label}
                    <ArrowUpRight className="size-4 text-neutral-500" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className={labelClass}>Contact</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href={CONTACT_HREF} className={`${linkClass} text-white underline decoration-brand-500 decoration-2`}>
                  Start a project
                </Link>
              </li>
              <li className="text-md text-neutral-400">Kathmandu, Nepal</li>
              <li className="text-md text-neutral-400">Working globally</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between gap-4 border-t border-white/15 py-6 font-mono text-xs text-neutral-500 md:mt-20">
          <p>© {new Date().getFullYear()} Nabin Paudel</p>
          <a href="#main" className="outline-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2">
            Back to top ↑
          </a>
        </div>
      </Container>
    </footer>
  );
}
