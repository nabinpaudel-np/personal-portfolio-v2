import { ArrowRight } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import Container from "@/components/layout/Container";
import FolderStack from "./FolderStack";

export default function WhatIDo() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="text-h2 text-primary lg:col-span-7">
            What I do
          </h2>
          <div className="lg:col-span-5">
            <p className="text-body-lg text-pretty text-tertiary">
              Project management is the core engine. Years inside software architectures, business building, growth funnels,
              and team operations make me useful far beyond a status updater.
            </p>
            <Button href="/work" size="lg" color="link-gray" iconTrailing={<ArrowRight data-icon />} className="mt-4">
              See the work
            </Button>
          </div>
        </div>

        <div className="mt-12 md:mt-16">
          <FolderStack />
        </div>
      </Container>
    </section>
  );
}
