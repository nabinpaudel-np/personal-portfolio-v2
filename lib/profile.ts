/** Profile content shared by the homepage and the About page. */

export const CAPABILITIES = [
  {
    title: "Technical project & product management",
    tab: "Projects",
    body: "I step into a messy, opaque project, diagnose blockers, establish clarity, align stakeholders, and get engineers shipping on cadence.",
    tags: ["Scope & roadmap", "Agile cadence", "Stakeholder comms", "QA & delivery"],
  },
  {
    title: "Technology & AI acceleration",
    tab: "Tech & AI",
    body: "I code and understand how modern software is architected. Not a full-time senior engineer — but I speak the language, build with AI, and review PRs.",
    tags: ["Full-stack architecture", "AI toolchains", "Rapid prototyping", "APIs"],
  },
  {
    title: "Business & growth operations",
    tab: "Growth",
    body: "I've worked the other side of the screen too — customer acquisition, CAC/LTV math, paid channels, and commercial go-to-market.",
    tags: ["Paid media", "GTM funnels", "Unit economics", "Process design"],
  },
  {
    title: "People & education",
    tab: "People",
    body: "I've designed and run internship programs, taught PM cohorts, and bridged raw student potential to day-one production readiness.",
    tags: ["Cohort instruction", "Mentorship", "Curriculum", "SOP playbooks"],
  },
];

/** "How I got here" steps, oldest first. `when` (e.g. "2019" or "2022 – 2025") replaces the step number when set. */
export type Milestone = { title: string; org: string; body: string; href: string; when?: string; now?: boolean };

export const MILESTONES: Milestone[] = [
  { title: "PM intern", org: "Webpoint Solutions", body: "Learned sprint realities and client realities from the floor up.", href: "/work#webpoint" },
  { title: "Project manager", org: "International client accounts", body: "Owned deliverables for US startups and enterprise partners.", href: "/work#webpoint" },
  { title: "PM leadership", org: "Department lead", body: "Built standard SOPs, mentored PMs, and structured company delivery.", href: "/work#webpoint" },
  { title: "Co-founder", org: "Trainingpoint", body: "Ran marketing, sales, and curriculum, and taught PM to aspiring tech talent.", href: "/work#trainingpoint" },
  { title: "Builder", org: "Sip Society & EdTech", body: "Built physical infrastructure, AI workflows, and content platforms.", href: "/work#sip-society" },
  { title: "Today", org: "Technical PM & builder", body: "Partnering with founders worldwide to ship clean software and lead teams.", now: true, href: "/about" },
];
