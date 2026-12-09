import { ArrowUpRight } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import Container from "@/components/layout/Container";
import { CONTACT_HREF } from "@/lib/site";

export default function FinalCTA() {
  return (
    <section className="bg-accent text-on-accent">
      <Container className="py-16 md:py-24">
        <p className="font-mono text-meta">Got something? —</p>
        <h2 className="mt-6 text-hero">
          LET&apos;S MAKE
          <br />
          SOMETHING
          <br />
          HAPPEN.
        </h2>

        <div className="mt-12 grid gap-8 border-t border-on-accent/25 pt-8 md:mt-16 lg:grid-cols-12 lg:items-end">
          <p className="max-w-xl text-body-lg text-pretty lg:col-span-7">
            A project that needs leadership? Something you want built? A team that&apos;s stuck? Or just an interesting
            problem that needs figuring out?
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 lg:col-span-5 lg:justify-end">
            {/* CONTACT_HREF is LinkedIn for now, so no separate LinkedIn link. */}
            <Button
              href={CONTACT_HREF}
              target="_blank"
              rel="noopener noreferrer"
              size="xl"
              color="dark"
              iconTrailing={<ArrowUpRight data-icon />}
            >
              Tell me about it
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
