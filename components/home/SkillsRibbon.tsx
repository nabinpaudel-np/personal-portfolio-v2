import type { FC, SVGProps } from "react";
import {
  CalendarCheck01,
  CheckVerified01,
  ClipboardCheck,
  File06,
  FileCode02,
  GraduationHat02,
  Rocket02,
  Route,
  Stars02,
  Ticket01,
  TrendUp01,
  Users01,
} from "@untitledui/icons";

/**
 * Section break: a slanted aqua ribbon of PM keywords, each led by its own icon, crossing a
 * counter-tilted surface band. The list scrolls slowly (two copies, slid by -50% — seamless);
 * reduced-motion users get it still. Decorative, so hidden from assistive tech.
 * Motion lives in styles/globals.css → "Skills ribbon".
 */

const SKILLS: { label: string; Icon: FC<SVGProps<SVGSVGElement>> }[] = [
  { label: "Requirements", Icon: ClipboardCheck },
  { label: "SRS", Icon: FileCode02 },
  { label: "PRD", Icon: File06 },
  { label: "Jira", Icon: Ticket01 },
  { label: "Sprint planning", Icon: CalendarCheck01 },
  { label: "Roadmaps", Icon: Route },
  { label: "Stakeholders", Icon: Users01 },
  { label: "QA & UAT", Icon: CheckVerified01 },
  { label: "Go-live", Icon: Rocket02 },
  { label: "AI workflows", Icon: Stars02 },
  { label: "Growth", Icon: TrendUp01 },
  { label: "Mentoring", Icon: GraduationHat02 },
];

function Row() {
  return (
    <span className="flex shrink-0 items-center">
      {SKILLS.map(({ label, Icon }) => (
        <span key={label} className="flex items-center gap-2.5 px-6 md:gap-3 md:px-9">
          <Icon className="size-5 shrink-0 md:size-6" strokeWidth={2.25} />
          {label}
        </span>
      ))}
    </span>
  );
}

export default function SkillsRibbon() {
  return (
    <div aria-hidden className="relative overflow-x-clip py-10 select-none md:py-14">
      <div className="absolute inset-x-[-5%] top-1/2 h-12 -translate-y-1/2 rotate-[2.5deg] bg-tertiary md:h-16" />
      <div className="relative -mx-[5%] -rotate-[1.5deg] bg-accent py-3 text-on-accent md:py-4">
        <div className="ribbon-track flex w-max font-display text-h3 whitespace-nowrap">
          <Row />
          <Row />
        </div>
      </div>
    </div>
  );
}
