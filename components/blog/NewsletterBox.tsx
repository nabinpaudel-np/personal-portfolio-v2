"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import { Input } from "@/components/base/input/input";
import Container from "@/components/layout/Container";

export default function NewsletterBox() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSent(true);
      setEmail("");
    }
  };

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-8 border-t border-primary pt-8 md:pt-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h2 className="text-display-md font-bold tracking-display text-balance text-primary md:text-display-xl">
              The no-bullshit dispatch
            </h2>
            <p className="mt-5 max-w-xl text-lg text-pretty text-tertiary">
              Once a month. Practical frameworks on technical project management, builder operations, and tech execution.
              Zero marketing fluff. Unsubscribe anytime.
            </p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-4">
            <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-start">
              <Input
                className="flex-1"
                size="lg"
                type="email"
                name="email"
                aria-label="Email address"
                isRequired
                hideRequiredIndicator
                placeholder="you@company.com"
                value={email}
                onChange={setEmail}
              />
              <Button type="submit" size="lg" color="primary" iconTrailing={ArrowRight}>
                Subscribe
              </Button>
            </form>
            <p className="mt-3 font-mono text-xs text-quaternary">One email a month. Your address stays private.</p>
            {sent && (
              <p role="status" className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary">
                <CheckCircle aria-hidden className="size-5 text-fg-success-primary" />
                You&apos;re signed up for the next dispatch.
              </p>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
