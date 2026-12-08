import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import Container from "@/components/layout/Container";
import { CONTACT_HREF, LINKEDIN_URL } from "@/lib/site";

export default function FinalCTA() {
  return (
    <section className="bg-brand-500 text-neutral-950">
      <Container className="py-16 md:py-24">
        <p className="font-mono text-xs">Got something? —</p>
        {/* Mobile size keeps the widest word ("SOMETHING", 7.96em) inside the screen. */}
        <h2 className="mt-6 font-poster text-[calc((100vw-2rem)/8.05)] leading-[0.86] md:text-[10.5vw] xl:text-[132px]">
          LET&apos;S MAKE
          <br />
          SOMETHING
          <br />
          HAPPEN.
        </h2>

        <div className="mt-12 grid gap-8 border-t border-neutral-950/25 pt-8 md:mt-16 lg:grid-cols-12 lg:items-end">
          <p className="max-w-xl text-lg text-pretty lg:col-span-7 md:text-xl">
            A project that needs leadership? Something you want built? A team that&apos;s stuck? Or just an interesting
            problem that needs figuring out?
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 lg:col-span-5 lg:justify-end">
            <Button
              href={CONTACT_HREF}
              size="xl"
              color="primary"
              iconTrailing={<ArrowRight data-icon />}
              className="hover:bg-neutral-800 hover:text-white hover:*:data-icon:text-white"
            >
              Tell me about it
            </Button>
            <Link
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-md font-semibold underline decoration-neutral-950/40 underline-offset-4 outline-neutral-950 hover:decoration-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              LinkedIn
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
