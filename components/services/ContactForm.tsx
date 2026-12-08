"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Check } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import { Input } from "@/components/base/input/input";
import { TextArea } from "@/components/base/textarea/textarea";
import Container from "@/components/layout/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { LIVE_CHANNELS } from "@/lib/site";
import { cx } from "@/utils/cx";

const INTENTS = [
  "I need a Project Manager",
  "Help leading my existing team",
  "I want a project built",
  "I need development help",
  "Marketing / growth help",
  "I want to discuss a role",
];

export default function ContactForm({ initialIntent = "" }: { initialIntent?: string }) {
  const [selected, setSelected] = useState<string[]>(initialIntent ? [initialIntent] : []);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  // A track button above can pick an intent after mount; merge it in.
  useEffect(() => {
    if (initialIntent) setSelected((prev) => (prev.includes(initialIntent) ? prev : [...prev, initialIntent]));
  }, [initialIntent]);

  const toggle = (intent: string) => {
    setSelected((prev) => (prev.includes(intent) ? prev.filter((i) => i !== intent) : [...prev, intent]));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSent(true);
      setSelected([]);
      formRef.current?.reset();
    }, 700);
  };

  return (
    <section className="scroll-mt-24 py-16 md:py-24" id="inquiry-station">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-10 lg:col-span-5">
            <SectionHeader
              eyebrow="Contact & triage"
              title="Don't write me a perfect brief."
              description="Tell me what's broken, what you're trying to build, or where you're stuck. We'll figure out the rest together."
            />

            <div className="border-t border-secondary pt-5">
              <h3 className="font-mono text-xs text-quaternary">What happens next</h3>
              <p className="mt-3 text-md text-tertiary">
                Submissions are reviewed directly by Nabin Paudel. Response window is typically within 24 hours Monday
                through Friday.
              </p>
            </div>

            {LIVE_CHANNELS.length > 0 && (
              <div className="border-t border-secondary pt-5">
                <h3 className="font-mono text-xs text-quaternary">Channels & direct presence</h3>
                <ul className="mt-3 space-y-2.5">
                  {LIVE_CHANNELS.map((c) => {
                    const external = c.href.startsWith("http");
                    return (
                      <li key={c.label}>
                        <a
                          href={c.href}
                          target={external ? "_blank" : undefined}
                          rel={external ? "noopener noreferrer" : undefined}
                          className="inline-flex items-center gap-1 text-md font-semibold text-primary underline decoration-neutral-300 underline-offset-4 outline-brand hover:decoration-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-4"
                        >
                          {c.label}
                          {external && <ArrowUpRight className="size-4 text-fg-quaternary" aria-hidden />}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <form ref={formRef} onSubmit={onSubmit} className="border-t border-primary pt-8">
              <fieldset>
                <legend className="text-sm font-medium text-secondary">
                  What are you looking for? <span className="font-normal text-tertiary">(Select one or more)</span>
                </legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {INTENTS.map((intent) => {
                    const isSelected = selected.includes(intent);
                    return (
                      <button
                        key={intent}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => toggle(intent)}
                        className={cx(
                          "inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2.5 text-sm font-semibold ring-1 transition duration-100 ease-linear ring-inset outline-brand focus-visible:outline-2 focus-visible:outline-offset-2",
                          isSelected
                            ? "bg-neutral-950 text-white ring-neutral-950"
                            : "bg-primary text-secondary ring-primary hover:bg-secondary hover:text-primary",
                        )}
                      >
                        {isSelected && <Check className="size-4 text-brand-500" aria-hidden />}
                        {intent}
                      </button>
                    );
                  })}
                </div>
                <input name="service_intent" type="hidden" value={selected.join("; ")} />
              </fieldset>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <Input name="name" type="text" label="Your name" placeholder="e.g. Maya Lin" isRequired size="md" />
                <Input
                  name="email"
                  type="email"
                  label="Direct email"
                  placeholder="maya@organization.com"
                  isRequired
                  size="md"
                />
              </div>

              <div className="mt-6">
                <TextArea
                  name="details"
                  label="What's broken, what are you building, or where are you stuck?"
                  placeholder="Tell me about current timelines, team composition, software stack, or key bottlenecks..."
                  rows={5}
                  isRequired
                />
              </div>

              <div className="mt-8 flex flex-col justify-between gap-4 border-t border-secondary pt-6 sm:flex-row sm:items-center">
                <p className="text-sm text-tertiary">Confidentiality guaranteed. No spam.</p>
                <Button
                  type="submit"
                  size="xl"
                  color="primary"
                  isLoading={submitting}
                  iconTrailing={sent ? undefined : ArrowRight}
                >
                  {sent ? "Sent, thank you" : "Send it"}
                </Button>
              </div>

              {sent && (
                <div role="status" className="mt-6 flex items-start gap-3 border-l-2 border-brand-500 py-1 pl-4 text-primary">
                  <Check className="mt-0.5 size-5 shrink-0 text-fg-brand-primary" aria-hidden />
                  <p className="text-md font-medium">Inquiry received. I will review and get back to you shortly.</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
