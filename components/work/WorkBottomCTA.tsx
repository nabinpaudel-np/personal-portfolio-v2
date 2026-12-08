import Link from "next/link";
import { ArrowRight } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import Container from "@/components/layout/Container";
import { CONTACT_HREF } from "@/lib/site";

/** Full-bleed orange band that sits directly on the footer, like the homepage FinalCTA. */
export default function WorkBottomCTA() {
  return (
    <section className="bg-brand-500 text-neutral-950">
      <Container className="py-16 md:py-24">
        <p className="font-mono text-xs">Next —</p>
        <h2 className="mt-6 max-w-4xl text-display-md font-bold tracking-display text-balance md:text-display-xl">
          Have a project that needs this kind of leadership?
        </h2>

        <div className="mt-12 grid gap-8 border-t border-neutral-950/25 pt-8 md:mt-16 lg:grid-cols-12 lg:items-end">
          <p className="max-w-xl text-lg text-pretty md:text-xl lg:col-span-7">
            You don&apos;t need another employee. You need someone experienced to walk into the mess, understand
            what&apos;s happening, align the engineers, and get everything shipped.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 lg:col-span-5 lg:justify-end">
            <Button
              href={CONTACT_HREF}
              size="xl"
              color="primary"
              iconTrailing={<ArrowRight data-icon />}
              className="hover:bg-neutral-800 hover:text-white hover:*:data-icon:text-white"
            >
              Let&apos;s talk
            </Button>
            <Link
              href="/services"
              className="text-md font-semibold underline decoration-neutral-950/40 underline-offset-4 outline-neutral-950 hover:decoration-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Explore services & models
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
