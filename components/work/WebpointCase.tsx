import Image from "next/image";
import CaseStudyEntry from "./CaseStudyEntry";

const BLOCKS = [
  {
    kicker: "Scope and pre-sales",
    title: "Discovery & SOW architecture",
    body: "Conducted deep-dive technical discovery with US client leadership. Framed precise Statements of Work, calculated technical capacity buffers, and prevented scope creep before development commenced.",
  },
  {
    kicker: "People and standards",
    title: "SOPs & PM onboarding",
    body: "Designed the organizational Project Management playbook. Standardized Jira cadences, sprint reporting rituals, asynchronous updates across contrasting timezones, and ran PM intern onboarding.",
  },
];

export default function WebpointCase() {
  return (
    <CaseStudyEntry
      id="webpoint"
      index="01"
      category="Systems leadership"
      scope="International software"
      client="Webpoint Solutions LLC"
      role="Project Management Intern → Project Manager → Senior PM & Department Lead"
      summary="I joined as a Project Management intern and progressively moved into project management leadership, ultimately orchestrating complex multi-zone software development, stakeholder negotiations, and the operational standards that governed the engineering org."
      mandate="Turning chaotic requirements from international clients into predictable, institutional-grade sprint shipments across distributed engineering squads."
      trajectory={[
        { phase: "Phase I", label: "PM Intern (Scrum/Jira/QA)" },
        { phase: "Phase II", label: "Project Manager (Direct Delivery)" },
        { phase: "Phase III", label: "Senior PM & Dept Leadership", highlight: true },
      ]}
      metrics={[
        { value: "04", label: "Nations represented", sub: "USA · UA · BR · NP" },
        { value: "100%", label: "SOP governance", sub: "Built PM framework" },
        { value: "30+", label: "Engineers led", sub: "Cross-functional" },
        { value: "12+", label: "SOWs architected", sub: "Pre-sales discovery" },
      ]}
    >
      <figure>
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl bg-neutral-100">
          <Image
            alt="Candid photo of a technical project manager leading a sprint planning whiteboard session with distributed engineering diagrams, system architecture wireframes, and JIRA board metrics"
            className="object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDevfJmAOP76OescryMM-dl1dWA3FOvWCsIMfBSLx4DaquubNErvPy-t9enIpcov6kmuqlHhL7rZS1fPr0hneCo4jvEAk7THFHRtV-bgwuUr5t2MK2x_SdWAW3ge7Jm64YkTPrMl8UviNfXZtGJ9CjY7U_4wqeRHwmQNFrSxKG9OB0_TGSwuB4J3fUK3ZNNVCGUMVZiqd-ATjXWcyeV6cW4Gzvn1y-aLzjvH6Cl9xijN9im95mTe6d_mg"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <figcaption className="mt-3 font-mono text-xs text-quaternary">Distributed sprint operations</figcaption>
      </figure>

      <div className="grid grid-cols-1 border-t border-primary md:grid-cols-2">
        {BLOCKS.map((b, i) => (
          <div
            key={b.title}
            className={`py-6 ${i === 1 ? "border-t border-secondary md:border-t-0 md:border-l md:pl-6" : "md:pr-6"}`}
          >
            <p className="font-mono text-xs text-quaternary">{b.kicker}</p>
            <h3 className="mt-3 text-xl font-semibold tracking-display text-primary">{b.title}</h3>
            <p className="mt-2 text-md text-tertiary">{b.body}</p>
          </div>
        ))}
      </div>
    </CaseStudyEntry>
  );
}
