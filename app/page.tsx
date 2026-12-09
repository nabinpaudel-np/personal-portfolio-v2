import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import WhatIDo from "@/components/home/WhatIDo";
import BookNote from "@/components/home/BookNote";
import SelectedWork from "@/components/home/SelectedWork";
import SkillsRibbon from "@/components/home/SkillsRibbon";
import CareerTimeline from "@/components/home/CareerTimeline";
import FinalCTA from "@/components/home/FinalCTA";
import { FEATURES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Technical PM, Builder & Educator",
  description:
    "Project management is the core engine. Software architecture, business building, growth funnels, and team operations make me useful far beyond a status updater.",
};

export default function Home() {
  return (
    <main>
      <Hero />
      <WhatIDo />
      <BookNote />
      {FEATURES.caseStudies && <SelectedWork />}
      <SkillsRibbon />
      <CareerTimeline viewAllHref="/about" />
      <FinalCTA />
    </main>
  );
}
