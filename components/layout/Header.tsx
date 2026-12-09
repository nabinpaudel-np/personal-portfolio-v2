"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Menu02, XClose } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import { CONTACT_HREF, NAV_LINKS } from "@/lib/site";
import { cx } from "@/utils/cx";
import Container from "./Container";
import ThemeToggle from "./ThemeToggle";

/** Always shown within this distance of the top of the page (px). */
const TOP_ZONE = 80;
/** Ignore scroll movements smaller than this (trackpad and momentum jitter). */
const JITTER = 6;

export default function Header() {
  const pathname = usePathname() ?? "";
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => setIsOpen(false), [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  // Slides away while you scroll down, back the moment you scroll up (and always near the top).
  // One passive listener, read once per frame; React skips the render when the value is unchanged.
  const [isTucked, setIsTucked] = useState(false);
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        if (y < TOP_ZONE) setIsTucked(false);
        else if (Math.abs(y - lastY) > JITTER) setIsTucked(y > lastY);
        if (y < TOP_ZONE || Math.abs(y - lastY) > JITTER) lastY = y;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={cx(
          "sticky top-0 z-50 bg-primary transition-transform duration-300 ease-out focus-within:translate-y-0 motion-reduce:transition-none",
          isTucked && !isOpen && "-translate-y-full",
        )}
      >
        <Container>
          <div className="flex h-16 items-center justify-between gap-6">
            <Link
              href="/"
              aria-label="Nabin Paudel — home"
              className="font-display text-h4 font-bold text-primary outline-brand focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              NABIN<span className="text-accent">.</span>
            </Link>

            <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cx(
                    "text-ui text-primary underline-offset-[6px] outline-brand focus-visible:outline-2 focus-visible:outline-offset-4",
                    isActive(link.href) ? "underline decoration-accent decoration-2" : "hover:underline",
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button href={CONTACT_HREF} target="_blank" rel="noopener noreferrer" size="sm" color="primary" iconTrailing={ArrowRight} className="hidden md:inline-flex">
                Let&apos;s talk
              </Button>
              <Button
                size="sm"
                color="tertiary"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                aria-controls="mobile-menu"
                iconLeading={isOpen ? XClose : Menu02}
                onPress={() => setIsOpen((v) => !v)}
                className="md:hidden"
              />
            </div>
          </div>
        </Container>
      </header>

      {isOpen && (
        <div id="mobile-menu" className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-primary md:hidden">
          <Container className="flex flex-col py-4">
            <nav aria-label="Mobile" className="flex flex-col border-t border-primary">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className="flex items-center justify-between border-b border-secondary py-5 font-display text-h3 text-primary"
                >
                  <span className={cx(isActive(link.href) && "underline decoration-accent decoration-2 underline-offset-8")}>
                    {link.label}
                  </span>
                  <ArrowRight className="size-5" aria-hidden />
                </Link>
              ))}
            </nav>
            <Button href={CONTACT_HREF} target="_blank" rel="noopener noreferrer" size="xl" color="primary" iconTrailing={ArrowRight} className="mt-8 w-full">
              Let&apos;s talk
            </Button>
          </Container>
        </div>
      )}
    </>
  );
}
