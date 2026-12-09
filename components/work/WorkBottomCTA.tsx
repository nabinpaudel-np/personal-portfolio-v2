import Link from "next/link";
import { ArrowUpRight } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import Container from "@/components/layout/Container";
import { CONTACT_HREF, FEATURES } from "@/lib/site";

/** Full-bleed orange band that sits directly on the footer, like the homepage FinalCTA. */
export default function WorkBottomCTA() {
  return (
    <section className="bg-accent text-on-accent">
      <Container className="py-16 md:py-24">
        <p className="font-mono text-meta">Next —</p>
        <h2 className="mt-6 max-w-4xl text-h2 text-balance">
          Have a project that needs this kind of leadership?
        </h2>

        <div className="mt-12 grid gap-8 border-t border-on-accent/25 pt-8 md:mt-16 lg:grid-cols-12 lg:items-end">
          <p className="max-w-xl text-body-lg text-pretty lg:col-span-7">
            You don&apos;t need another employee. You need someone experienced to walk into the mess, understand
            what&apos;s happening, align the engineers, and get everything shipped.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 lg:col-span-5 lg:justify-end">
            <Button
              href={CONTACT_HREF}
              target="_blank"
              rel="noopener noreferrer"
              size="xl"
              color="dark"
              iconTrailing={<ArrowUpRight data-icon />}
            >
              Let&apos;s talk
            </Button>
            {FEATURES.caseStudies && (
              <Link
                href="/case-studies"
                className="text-ui underline decoration-on-accent/40 underline-offset-4 outline-on-accent hover:decoration-on-accent focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Read the case studies
              </Link>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
