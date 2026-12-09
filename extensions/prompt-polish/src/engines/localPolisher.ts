import { compress } from "./compressor";

/**
 * Instant local Polish: no API key, no network. It reads the intent (coding, email, writing, visual design,
 * analysis, brainstorming, and for students: essays, assignments, research and studying) and the domain ("my saas" →
 * B2B SaaS) from keywords, tidies the request into a task line ("I want to generate poster" → "Generate a
 * poster"), and wraps it in a template for the chosen mode. It doesn't invent facts: missing details become a
 * [bracketed] slot for the user to fill in, which matters most for students, whose "write me essay" leaves out
 * the question, the level, the length and the citation style.
 */

export type PolishMode = "general" | "coding" | "reasoning" | "concise";
export type Intent =
  | "coding"
  | "email"
  | "essay"
  | "assignment"
  | "research"
  | "study"
  | "writing"
  | "visual"
  | "analysis"
  | "brainstorming"
  | "general";

export const POLISH_MODES: { id: PolishMode; label: string; hint: string }[] = [
  { id: "general", label: "General Structured", hint: "Role, task, requirements and a slot for details" },
  { id: "coding", label: "Coding / Debug", hint: "Root cause first, then the fixed code" },
  { id: "reasoning", label: "Step-by-Step Reasoning", hint: "Assumptions, working, then the answer" },
  { id: "concise", label: "Concise & Direct", hint: "Straight answer, no preamble" },
];

export type PolishResult = {
  text: string;
  changed: boolean;
  intent: Intent;
};

/** Heading lines this engine writes; a prompt that already has them isn't wrapped a second time. */
const TEMPLATE_MARKERS = /^(?:Task:|Requirements:|Approach:)/m;
/** The Concise template's heading lines, which no one else writes exactly like this. */
const CONCISE_HEADINGS = /^(?:Answer directly and concisely|Keep it simple|Keep it tight):$/m;

export function polishLocal(input: string, mode: PolishMode = "general"): PolishResult {
  const raw = input.replace(/\r\n?/g, "\n").trim();
  const intent = detectIntent(raw);
  if (!raw || CONCISE_HEADINGS.test(raw) || (TEMPLATE_MARKERS.test(raw) && /^Act as |^Task:/m.test(raw))) {
    return { text: input, changed: false, intent };
  }

  const domain = detectDomain(raw);
  const task = studentTask(toTask(raw), intent);
  const effective: PolishMode = mode === "general" && intent === "coding" ? "coding" : mode;

  let text: string;
  switch (effective) {
    case "coding":
      text = codingTemplate(task, raw);
      break;
    case "reasoning":
      text = reasoningTemplate(task, intent);
      break;
    case "concise":
      text = conciseTemplate(task, raw, intent);
      break;
    default:
      text = generalTemplate(task, raw, intent, domain);
  }
  return { text, changed: text !== raw, intent };
}

/* ------------------------------------------------------------------------------------------------ */
/* Intent and domain                                                                                 */
/* ------------------------------------------------------------------------------------------------ */

/** Unmistakably about code. */
const CODE_STRONG =
  /```|\b(?:code|coding|bug|bugs|debug|debugging|exception|stack ?trace|traceback|regex|refactor|compile|compiler|syntax error|unit tests?|null pointer|undefined is not|segfault|endpoint|algorithm)\b/i;
/** Languages and tools: code unless the prompt is a piece of writing about them. */
const CODE_WEAK =
  /\b(?:function|method|class|script|query|api|sql|python|javascript|typescript|java|c\+\+|c#|golang|rust|php|ruby|swift|kotlin|react|next\.?js|node(?:\.js)?|django|flask|laravel|css|html|bash|shell|docker|kubernetes|git|error)\b/i;
const EMAIL = /\b(?:e-?mails?|newsletter|outreach|follow[- ]?up|cold (?:message|pitch)|reply to|inbox)\b/i;
const IDEAS = /\b(?:brainstorm|ideas?|suggestions?|names? for|come up with|think of|ways to|options for|slogans?|taglines?)\b/i;
const ANALYSIS =
  /\b(?:analy[sz]e|analysis|compare|comparison|evaluate|assess|review|pros and cons|trade-?offs?|metrics|dataset|insights?|trends?|explain why|root cause|swot|research|breakdown)\b/i;
const WRITING_NOUNS =
  /\b(?:blog|article|post|essay|story|poem|caption|bio|copy|headline|landing page|cover letter|resume|cv|speech|press release|product description|linkedin|tweet|thread|video|youtube|podcast)\b/i;
const WRITING_VERBS = /^(?:please\s+)?(?:write|draft|rewrite|edit|proofread|compose|polish)\b/i;
/** Things you look at rather than read. */
const VISUAL =
  /\b(?:posters?|flyers?|banners?|logos?|thumbnails?|illustrations?|infographics?|brochures?|billboards?|mock-?ups?|wallpapers?|stickers?|icons?|(?:business|invitation|greeting|gift) cards?|images?|pictures?|photos?|graphics?|artwork|drawings?|paintings?|ad creatives?)\b/i;
/** Asking for one to be made ("generate poster", "I need a logo"), not asking about one ("analyze this image"). */
const MAKE_VISUAL = /\b(?:generate|create|make|design|draw|paint|illustrate|render|produce|want|need|would like|['’]d like)\b/i;
const VISUAL_LEAD = /^(?:an?\s+)?(?:image|picture|photo|illustration|drawing|painting|poster|logo)s?\s+(?:of|for)\b/i;
const QUESTION = /^(?:what|which|how|why|when|where|should|is|are|does|do)\b/i;

/* School and university work, typed in a hurry: the key words also match common misspellings ("assignemt"). */
const ESSAY_WORD = "(?:essays?|esays?|esseys?|eassys?|essy)";
const ASSIGNMENT_WORD =
  "(?:assignments?|assignemts?|assigments?|assignmnets?|assingments?|asignments?|assignements?|assignmets?|assginments?|assignmnts?)";
const RESEARCH_WORD = "(?:research|reserch|reaserch|researh|resarch|reseach|reasearch)";
const ESSAY = new RegExp(
  `\\b(?:${ESSAY_WORD}|research papers?|term papers?|thesis|dissertation|literature review|lab report|book report|reflection paper|reflective (?:essay|journal)|annotated bibliography|personal statement)\\b`,
  "i",
);
const ASSIGNMENT = new RegExp(
  `\\b(?:${ASSIGNMENT_WORD}|homework|home work|coursework|worksheet|problem sets?|exercises? (?:from|in|on)|answer (?:these|the following|this|all the) questions?|solve (?:these|this|the following|all the) (?:questions?|problems?|sums?))\\b`,
  "i",
);
/** Researching a topic to learn it or write it up. Market, user or competitor research is analysis. */
const RESEARCH = new RegExp(`\\b${RESEARCH_WORD}\\b`, "i");
const BUSINESS_RESEARCH = /\b(?:market|user|customer|competitor|competitive|ux|keyword|product)\s+research\b/i;
const STUDY =
  /\b(?:learn|learning|teach me|study|studying|revise|revising|revision|exams?|midterms?|finals|quiz me|flash ?cards|test prep|syllabus|lecture|semester|class notes|notes on|tutor|understand)\b/i;

function isVisual(text: string): boolean {
  return VISUAL.test(text) && (MAKE_VISUAL.test(text) || VISUAL_LEAD.test(text)) && !WRITING_VERBS.test(text) && !QUESTION.test(text);
}

export function detectIntent(text: string): Intent {
  // "write a python script" is coding, "write a blog post about python" is writing,
  // "ideas for a blog post" is brainstorming, "write a blog post with ideas" is writing.
  if (CODE_STRONG.test(text)) return "coding";
  if (EMAIL.test(text)) return "email";
  if (IDEAS.test(text) && !WRITING_VERBS.test(text)) return "brainstorming";
  if (ESSAY.test(text)) return "essay";
  if (RESEARCH.test(text) && !BUSINESS_RESEARCH.test(text)) return "research";
  if (ASSIGNMENT.test(text)) return "assignment";
  if (STUDY.test(text)) return "study";
  if (CODE_WEAK.test(text) && !WRITING_NOUNS.test(text)) return "coding";
  if (isVisual(text)) return "visual";
  if (ANALYSIS.test(text)) return "analysis";
  if (WRITING_VERBS.test(text) || WRITING_NOUNS.test(text)) return "writing";
  return "general";
}

const DOMAINS: [RegExp, string][] = [
  [/\bsaas\b|\bb2b\b/i, "B2B SaaS"],
  [/\be-?commerce\b|\bonline (?:store|shop)\b|\bshopify\b/i, "e-commerce"],
  [/\breal estate\b|\bproperty\b/i, "real estate"],
  [/\bhealth ?care\b|\bmedical\b|\bclinic\b|\bpatients?\b/i, "healthcare"],
  [/\bfintech\b|\bfinance\b|\bbanking\b|\binvest(?:ing|ment|or)s?\b/i, "finance"],
  [/\bed-?tech\b|\beducation\b|\bstudents?\b|\bteachers?\b|\bcourse\b/i, "education"],
  [/\bmarketing\b|\bseo\b|\bads?\b|\bcampaign\b|\bbrand(?:ing)?\b/i, "marketing"],
  [/\bstartup\b|\bfounders?\b|\binvestors? pitch\b/i, "startup"],
  [/\blegal\b|\blawyer\b|\bcontract\b/i, "legal"],
  [/\bproject management\b|\bstakeholders?\b|\bsprint\b|\bagile\b|\bscrum\b/i, "project management"],
];

function detectDomain(text: string): string | null {
  for (const [re, label] of DOMAINS) if (re.test(text)) return label;
  return null;
}

const LANGUAGES: [RegExp, string][] = [
  [/\btypescript\b|\bts\b(?=.*\b(?:type|interface)\b)/i, "TypeScript"],
  [/\bnext\.?js\b/i, "Next.js"],
  [/\breact\b/i, "React"],
  [/\bnode(?:\.js)?\b/i, "Node.js"],
  [/\bjavascript\b|\bjs\b/i, "JavaScript"],
  [/\bpython\b|\bdjango\b|\bflask\b|\bpandas\b/i, "Python"],
  [/\bjava\b/i, "Java"],
  [/\bc#|\.net\b/i, "C#"],
  [/\bc\+\+/i, "C++"],
  [/\bgolang\b|\bgo (?:code|program|function)\b/i, "Go"],
  [/\brust\b/i, "Rust"],
  [/\bphp\b|\blaravel\b/i, "PHP"],
  [/\bruby\b|\brails\b/i, "Ruby"],
  [/\bswift\b|\bios\b/i, "Swift"],
  [/\bkotlin\b|\bandroid\b/i, "Kotlin"],
  [/\bsql\b|\bpostgres(?:ql)?\b|\bmysql\b/i, "SQL"],
  [/\bbash\b|\bshell\b|\bzsh\b/i, "shell scripting"],
  [/\bcss\b|\bhtml\b|\btailwind\b/i, "front-end"],
];

const SUBJECTS: [RegExp, string][] = [
  [/\b(?:maths?|mathematics|algebra|calculus|geometry|trigonometry)\b/i, "math"],
  [/\bstatistics\b|\bstats\b|\bprobability\b/i, "statistics"],
  [/\bphysics\b/i, "physics"],
  [/\bchemistry\b/i, "chemistry"],
  // "photo…sis" also catches a misspelled photosynthesis ("photothynsesis").
  [/\bbiology\b|\bphoto[a-z]*sis\b|\bgenetics\b|\bdna\b|\bevolution\b|\becosystems?\b|\bcells?\b/i, "biology"],
  [/\bhistory\b/i, "history"],
  [/\bgeography\b/i, "geography"],
  [/\beconomics\b|\bmicroeconomics\b|\bmacroeconomics\b/i, "economics"],
  [/\baccounting\b|\bbookkeeping\b/i, "accounting"],
  [/\b(?:english|literature|grammar)\b/i, "English"],
  [/\bcomputer science\b|\bprogramming\b|\bcoding\b/i, "computer science"],
  [/\bsql\b/i, "SQL"],
  [/\bpython\b/i, "Python"],
  [/\bpsychology\b/i, "psychology"],
  [/\bsociology\b/i, "sociology"],
  [/\bphilosophy\b/i, "philosophy"],
  [/\bpolitical science\b|\bpolitics\b/i, "political science"],
  [/\bmarketing\b/i, "marketing"],
  [/\bbusiness studies\b|\bmanagement\b/i, "business"],
  [/\bnursing\b/i, "nursing"],
];

function detectSubject(text: string): string | null {
  for (const [re, label] of SUBJECTS) if (re.test(text)) return label;
  return null;
}

function detectLanguage(text: string): string | null {
  for (const [re, label] of LANGUAGES) if (re.test(text)) return label;
  return null;
}

/* ------------------------------------------------------------------------------------------------ */
/* Task line                                                                                         */
/* ------------------------------------------------------------------------------------------------ */

/** Words with fixed casing, fixed when they appear in lowercase. */
const CASING: Record<string, string> = {
  saas: "SaaS", b2b: "B2B", b2c: "B2C", api: "API", apis: "APIs", sql: "SQL", ui: "UI", ux: "UX", seo: "SEO",
  ai: "AI", css: "CSS", html: "HTML", json: "JSON", pdf: "PDF", crm: "CRM", kpi: "KPI", kpis: "KPIs", roi: "ROI",
  aws: "AWS", gcp: "GCP", llm: "LLM", llms: "LLMs", faq: "FAQ", faqs: "FAQs", cta: "CTA", mvp: "MVP", okr: "OKR",
  okrs: "OKRs", javascript: "JavaScript", typescript: "TypeScript", python: "Python", react: "React",
  linkedin: "LinkedIn", youtube: "YouTube", github: "GitHub", iphone: "iPhone", ios: "iOS", wordpress: "WordPress",
};

/** Things you write or build, for "write cold email" → "write a cold email". */
const DELIVERABLES =
  "email|blog post|post|cover letter|letter|essay|function|script|plan|outline|tweet|thread|story|poem|report|summary|proposal|resume|bio|headline|slogan|tagline|newsletter|press release|landing page|component|query|regex|class|test|message|caption|description|ad|pitch|speech|agenda|checklist|template|job description|policy|poster|flyer|banner|logo|thumbnail|illustration|image|picture|photo|infographic|brochure|icon|wallpaper|sticker|mockup|graphic|card|video|website|app|research paper|term paper|lab report|book report|presentation|notes|assignment";

/** Verbs that already make a good instruction: "I want to generate a poster" → "Generate a poster". */
const MAKE_VERBS =
  /^(?:write|draft|create|compose|make|generate|build|design|plan|prepare|draw|paint|illustrate|produce|develop|code|edit|rewrite|translate|summarize|list|find|convert|fix|improve|optimize)\b/i;
/** "I want to …", "I need to …", "I'd like to …", "I wanna …". */
const FIRST_PERSON =
  /^I\s+(?:really\s+|just\s+)?(?:(?:want|need|would like|['’]d like|am trying|['’]m trying|am looking|['’]m looking|am planning|['’]m planning|have) to|wanna)\s+/i;
/** "I want a poster for …", "I need a logo …": a thing, not an action. */
const WANT_A_THING = new RegExp(
  `^I\\s+(?:really\\s+|just\\s+)?(?:want|need|would like|['’]d like)\\s+(an?\\s+(?:[\\w-]+\\s+){0,2}?(?:${DELIVERABLES})\\b)`,
  "i",
);

/** Turn a first-person wish into an instruction, without changing what's being asked for. */
function asInstruction(t: string): string {
  const thing = t.match(WANT_A_THING);
  if (thing?.[1]) return `Create ${thing[1]}${t.slice(thing[0].length)}`;
  const lead = t.match(FIRST_PERSON);
  if (!lead) return t;
  const rest = t.slice(lead[0].length);
  if (MAKE_VERBS.test(rest)) return rest;
  // "I want to know how DNS works" → "Explain how DNS works"; "I want to learn SQL" → "Help me learn SQL".
  if (/^(?:know|understand)\b/i.test(rest)) return rest.replace(/^(?:know|understand)(?:\s+(?:more\s+)?about)?\s+/i, "explain ");
  return `help me ${rest}`;
}

/** "esay" → "essay", "assignemt" → "assignment", "reserch" → "research", so the rest of the task line reads them. */
const SCHOOL_WORDS: [RegExp, string][] = [
  [new RegExp(`\\b${ESSAY_WORD}\\b`, "gi"), "essay"],
  [new RegExp(`\\b${ASSIGNMENT_WORD}\\b`, "gi"), "assignment"],
  [new RegExp(`\\b${RESEARCH_WORD}\\b`, "gi"), "research"],
];
function fixSchoolWords(t: string): string {
  for (const [re, word] of SCHOOL_WORDS) {
    t = t.replace(re, (w) => (word !== "research" && /s$/i.test(w) && !/^essy$/i.test(w) ? `${word}s` : word));
  }
  return t;
}

function toTask(raw: string): string {
  // Long or multi-line prompts are kept as written; only a short request gets tidied into a sentence.
  if (raw.includes("\n") || raw.split(/\s+/).length > 40) return raw;

  // The compressor's clean-up first: greetings, "could you please", "thanks in advance" and other filler.
  let t = compress(raw).text.replace(/\s+/g, " ").trim() || raw.replace(/\s+/g, " ").trim();
  t = fixSchoolWords(t);
  t = asInstruction(t);
  // "write me essay" → "write essay" (the article is added below); "give me ideas" keeps its "me".
  t = t.replace(
    new RegExp(`^(write|draft|create|compose|make|generate|design|build|prepare|draw)\\s+me\\s+(?=(?:an?\\s+)?(?:[\\w-]+\\s+){0,2}?(?:${DELIVERABLES})\\b)`, "i"),
    "$1 ",
  );
  // "image of a cat in space" → "create an image of a cat in space".
  t = t.replace(/^(?:an?\s+)?(image|picture|photo|illustration|drawing|painting)(?=\s+of\b)/i, (_, noun: string) => `create ${article(noun)} ${noun.toLowerCase()}`);
  t = t.replace(/\b[a-z][a-z0-9+#.]*\b/g, (w) => CASING[w] ?? w);
  t = t.replace(/\bcold email\b/gi, "cold outreach email");
  t = t.replace(/\bmy SaaS\b(?!\s+(?:product|app|tool|platform|company|business|startup|idea))/g, "my SaaS product");
  t = t.replace(
    new RegExp(
      `^(write|draft|create|compose|make|generate|build|design|plan|prepare)\\s+(?!(?:a|an|the|my|our|your|some|me|us|\\d+)\\b)((?:[\\w-]+\\s+){0,2}?)(${DELIVERABLES})\\b`,
      "i",
    ),
    (_, verb: string, adjectives: string, noun: string) => {
      const next = (adjectives || noun).trimStart();
      const article = /^[aeiou]/i.test(next) && !/^(?:uni|use|one)/i.test(next) ? "an" : "a";
      return `${verb} ${article} ${adjectives}${noun}`;
    },
  );
  t = t.charAt(0).toUpperCase() + t.slice(1);
  if (!/[.!?:]$/.test(t)) t += ".";
  return t;
}

/**
 * A student's one-liner, said the way a brief would say it: "do research on topic of X" → "Research this topic:
 * X." and "do assignment of X" → "Write an assignment on X." (a written assignment, not a set of questions).
 */
const RESEARCH_TOPIC = new RegExp(
  `^(?:help me\\s+)?(?:(?:do|make|conduct|carry out)\\s+)?(?:(?:a|some|deep|detailed|in-depth|proper)\\s+)*${RESEARCH_WORD}(?:\\s+|(?=[.!?]*$))(?:(?:on|about|into|regarding)\\s+)?(?:(?:(?:the|a)\\s+)?(?:topic|subject)\\s+)?(?:(?:of|on|about)\\s+|:\\s*)?(.*?)[.!?]*$`,
  "i",
);
const ASSIGNMENT_TOPIC = new RegExp(
  `^(?:help me\\s+)?(?:do|write|make|complete|prepare|create|finish)\\s+(?:(?:an?|my|the|this)\\s+)?((?:[\\w-]+\\s+){0,2}?)${ASSIGNMENT_WORD}\\s+(?:on|of|about|regarding)\\s+(?:the\\s+topic\\s+(?:of\\s+)?|topic\\s+(?:of\\s+)?)?(.+?)[.!?]*$`,
  "i",
);

function studentTask(task: string, intent: Intent): string {
  if (intent === "research") {
    const topic = task.match(RESEARCH_TOPIC)?.[1]?.trim();
    if (topic === undefined) return task;
    return `Research this topic: ${topic || "[your topic]"}.`;
  }
  if (intent === "assignment") {
    const m = task.match(ASSIGNMENT_TOPIC);
    if (!m || /^(?:this|these|my|the following)\b/i.test(m[2]!)) return task;
    const kind = `${m[1]!.toLowerCase()}assignment`;
    return `Write ${article(kind)} ${kind} on ${m[2]}.`;
  }
  return task;
}

/** "Write an assignment on X": a piece of writing, as opposed to questions to work through. */
const WRITTEN_ASSIGNMENT = /^Write an? (?:[\w-]+ ){0,2}?assignment on /;

function article(phrase: string): string {
  return /^[aeiou]/i.test(phrase) && !/^(?:uni|use|one)/i.test(phrase) ? "an" : "a";
}

/* ------------------------------------------------------------------------------------------------ */
/* Templates                                                                                         */
/* ------------------------------------------------------------------------------------------------ */

function block(task: string): string {
  return task.includes("\n") ? `Task:\n${task}` : `Task: ${task}`;
}

function bullets(items: string[]): string {
  return items.map((i) => `- ${i}`).join("\n");
}

function generalTemplate(task: string, raw: string, intent: Intent, domain: string | null): string {
  const isCold = /\b(?:cold|outreach|sales|prospect|pitch)\b/i.test(raw);
  const isSocial = /\b(?:linkedin|tweet|thread|instagram|caption|social)\b/i.test(raw);

  let role: string;
  let requirements: string[];
  let details: string;

  switch (intent) {
    case "email":
      role = domain ? `expert ${domain} copywriter` : "expert email copywriter";
      requirements = isCold
        ? [
            "Keep it under 120 words with a compelling, low-friction subject line.",
            "Focus on a clear pain point, specific value proposition, and a single soft call-to-action.",
            "Avoid generic buzzwords and fluff.",
          ]
        : [
            "Use a clear subject line and get to the point in the first sentence.",
            "Keep the tone friendly and professional, and the email short.",
            "End with one clear next step.",
          ];
      details = isCold
        ? domain === "B2B SaaS"
          ? "[Add your product name, target audience, and key benefit here]"
          : "[Add who you're writing to, what you offer, and the one action you want them to take]"
        : "[Add the recipient, the purpose of the email, and any key details here]";
      break;
    case "writing":
      role = isSocial ? "expert social media copywriter" : domain ? `expert ${domain} writer and editor` : "expert writer and editor";
      requirements = [
        "Open with a strong hook and keep to one clear main idea.",
        "Use plain language and short paragraphs; cut filler and clichés.",
        "Match the tone to the audience and end with a clear takeaway or call to action.",
      ];
      details = "[Add the audience, tone, length, and key points to cover here]";
      break;
    case "visual":
      return visualTemplate(task, raw, domain);
    case "essay":
      return essayTemplate(task, raw);
    case "assignment":
      return WRITTEN_ASSIGNMENT.test(task) ? writtenAssignmentTemplate(task, raw) : assignmentTemplate(task, raw);
    case "research":
      return researchTemplate(task, raw);
    case "study":
      return studyTemplate(task, raw);
    case "analysis":
      role = domain ? `experienced ${domain} analyst` : "experienced analyst";
      requirements = [
        "Lay out the key factors before drawing conclusions.",
        "Back each point with evidence or reasoning, and flag any assumptions.",
        "Finish with a short summary and clear recommendations.",
      ];
      details = "[Add the data, sources, or situation to analyze here]";
      break;
    case "brainstorming":
      role = domain ? `creative ${domain} strategist` : "creative strategist";
      requirements = [
        "Give 10 distinct ideas, each with a one-line explanation.",
        "Mix safe, practical options with a few bold ones.",
        "Mark your top 3 picks and say why.",
      ];
      details = "[Add your goal, audience, and any constraints here]";
      break;
    default:
      role = domain ? `expert in ${domain}` : "expert assistant";
      requirements = [
        "Be specific and accurate, and say so if something is uncertain.",
        "Structure the answer with short sections or bullet points.",
        "If key details are missing, state the assumptions you make.",
      ];
      details = "[Add any background, constraints, or examples here]";
  }

  return [
    `Act as ${article(role)} ${role}.`,
    block(task),
    `Requirements:\n${bullets(requirements)}`,
    `Context / Details to incorporate:\n${details}`,
  ].join("\n\n");
}

function codingTemplate(task: string, raw: string): string {
  const language = detectLanguage(raw);
  const role = language ? `senior ${language} engineer` : "senior software engineer";
  const isBug =
    /\b(?:bug|error|exception|throws?|thrown|raises?|fails?|failing|broken|crash(?:es)?|doesn'?t work|not working|stack ?trace|traceback|debug|\w+(?:Error|Exception))\b/i.test(raw);
  const hasCode = /```|\n {2,}\S|[;{}]\s*$/m.test(raw);

  const context = isBug
    ? [
        `Language / framework: ${language ?? "[e.g. Python 3.12, React 19]"}`,
        "What I expected: [describe the expected behavior]",
        "What actually happens: [paste the error message or logs]",
        ...(hasCode ? [] : ["Relevant code: [paste the smallest snippet that shows the problem]"]),
      ]
    : [
        `Language / framework: ${language ?? "[e.g. TypeScript, Python]"}`,
        "Inputs and expected output: [describe or give an example]",
        "Constraints: [performance, libraries to use or avoid, style]",
      ];

  const requirements = isBug
    ? [
        "Find the root cause before suggesting a fix.",
        "Show the corrected code, with brief comments on what changed and why.",
        "Point out edge cases or side effects of the fix.",
      ]
    : [
        "Write clean, idiomatic, working code with brief comments where they help.",
        "Handle edge cases and invalid input.",
        "Explain how to run or test it in a few lines.",
      ];

  return [
    `Act as ${article(role)} ${role}.`,
    block(task),
    `Context:\n${bullets(context)}`,
    `Requirements:\n${bullets(requirements)}`,
  ].join("\n\n");
}

function reasoningTemplate(task: string, intent: Intent): string {
  const steps = [
    "1. Restate the problem in one sentence and list any assumptions.",
    "2. Work through it step by step, showing your reasoning.",
    "3. Check the result for mistakes or missing cases.",
    "4. End with a short, clear final answer.",
  ];
  const details =
    intent === "analysis" ? "[Add the data or situation to reason about here]" : "[Add any facts, numbers, or constraints here]";
  return [block(task), `Approach:\n${steps.join("\n")}`, `Context / Details:\n${details}`].join("\n\n");
}

/* Visual design: posters and other layouts with text, logos, and images. */

type VisualKind = "layout" | "logo" | "image";
const LAYOUT_NOUN =
  /\b(poster|flyer|banner|thumbnail|brochure|billboard|infographic|(?:business |invitation |greeting |gift )?card|ad creative|cover)s?\b/i;
const PROMO = /\b\d{1,3}(?:\.\d+)?\s?%\s*off\b|\b(?:discount|sale|offer|deal|promo(?:tion)?|coupon|clearance|bogo|buy one get one)\b/i;

function visualKind(raw: string): VisualKind {
  if (/\blogos?\b/i.test(raw)) return "logo";
  return LAYOUT_NOUN.test(raw) ? "layout" : "image";
}

/** "50% off" → "50% OFF", as it should read on the design. */
function offerText(raw: string): string | null {
  const m = raw.match(/\b(\d{1,3}(?:\.\d+)?)\s?%\s*off\b/i);
  return m ? `${m[1]}% OFF` : null;
}

function visualTemplate(task: string, raw: string, domain: string | null): string {
  const kind = visualKind(raw);
  let role: string;
  let requirements: string[];
  let details: string[];

  if (kind === "logo") {
    role = "expert logo and brand identity designer";
    requirements = [
      "Keep it simple and recognizable at small sizes, and make it work in one color.",
      "Make it distinctive and true to the brand's personality; avoid the obvious clichés for the industry.",
      "Show 3 different directions, each with a one-line rationale.",
    ];
    details = [
      "Brand name and what it does: [name, product or service]",
      "Personality and audience: [e.g. premium and calm, for young professionals]",
      "Colors or styles to use or avoid: [any you already have]",
    ];
  } else if (kind === "layout") {
    const noun = (raw.match(LAYOUT_NOUN)?.[1] ?? "design").toLowerCase();
    const promo = PROMO.test(raw);
    const offer = offerText(raw);
    role = promo ? "expert graphic designer for retail promotions" : domain ? `expert ${domain} graphic designer` : "expert graphic designer";
    requirements = promo
      ? [
          `Make the offer the hero: ${offer ? `"${offer}"` : "the deal"} in large, bold type that reads at a glance.`,
          "Show the product clearly, with a short headline and one call to action.",
          "Keep the layout clean, with strong contrast and plenty of space.",
          `Spell every word on the ${noun} exactly as given.`,
        ]
      : [
          "Lead with one clear headline and a single focal point.",
          "Keep the text short: the headline, one supporting line, and a call to action if it needs one.",
          "Keep the layout clean, with strong contrast and plenty of space.",
          `Spell every word on the ${noun} exactly as given.`,
        ];
    details = [
      "Brand or business name: [name]",
      promo
        ? `Text on the ${noun}: [headline, offer dates and terms, address or website]`
        : `Text on the ${noun}: [headline and any other wording]`,
      "Style and colors: [e.g. dark and premium, bright and playful, minimal]",
      "Size: [e.g. A4 print, 1080×1350 for Instagram, 1280×720 for YouTube]",
    ];
  } else {
    role = "expert illustrator and art director";
    requirements = [
      "Make the subject clear, with a simple composition and one focal point.",
      "Keep the style, lighting, and colors consistent.",
      "Leave out any text unless it's asked for.",
    ];
    details = [
      "Style: [e.g. photorealistic, flat illustration, watercolor, 3D render]",
      "Mood and colors: [e.g. warm and calm, bold and bright]",
      "Size or aspect ratio: [e.g. square, 16:9, phone wallpaper]",
    ];
  }

  const thing = kind === "logo" ? "logo" : kind === "layout" ? (raw.match(LAYOUT_NOUN)?.[1] ?? "design").toLowerCase() : "image";
  return [
    `Act as ${article(role)} ${role}.`,
    block(task),
    askFirstToMake(thing),
    `Requirements:\n${bullets(requirements)}`,
    `${FILL_IN}\n${bullets(details)}`,
  ].join("\n\n");
}

const FILL_IN = "Fill in before sending:";

/**
 * Slots are easy to send unfilled, and the examples in them are easy to take as the answer, so the prompt
 * says that a slot still in brackets is blank and has the assistant ask for it first, with "skip" for a
 * general answer.
 */
const ASK_FIRST =
  'Before you start: anything still in [square brackets] above is a blank I haven\'t filled in, even if it shows examples, so don\'t pick one for me. If any are left (other than ones marked optional), don\'t answer yet. Ask me for them in one short numbered list, and tell me I can reply "skip" to get a general answer based on sensible assumptions, which you\'ll state. If everything is filled in, go ahead.';
const ASK_FIRST_SHORT =
  'Anything above still in [brackets] is a blank, not an answer: ask me for it before answering; I can reply "skip" for a general answer.';

/** Image tools start making the image straight away, so for a design the check comes before the brief. */
function askFirstToMake(thing: string): string {
  return `Before you make the ${thing}: anything still in [square brackets] under "Fill in before sending" is a blank I haven't filled in, even if it shows examples, so don't pick one for me. If any are left, don't make the ${thing} yet. Ask me for them in one short numbered list, and tell me I can reply "skip" to let you choose, and you'll say what you chose. If everything is filled in, go ahead.`;
}

/* Students: the request is usually one line, so the template asks for what a good answer needs. */

/** The prompt already carries the material (a pasted question or brief), so don't ask for it again. */
function hasMaterial(raw: string): boolean {
  return raw.includes("\n") || raw.split(/\s+/).length > 25;
}


/** "Write an essay." → "Write an essay on [your topic]." when no topic was given. */
function withTopic(task: string): string {
  if (task.includes("\n") || !ESSAY.test(task)) return task;
  const afterNoun = task.split(ESSAY)[1] ?? "";
  if (/\b(?:on|about|regarding|discussing|analy[sz]ing|exploring|for|of)\b|:/i.test(afterNoun)) return task;
  return task.replace(/[.!?]?$/, " on [your topic].");
}

function essayTemplate(task: string, raw: string): string {
  const subject = detectSubject(raw);
  const role = subject ? `expert ${subject} writer and academic tutor` : "expert academic writer and tutor";
  const titled = withTopic(task);
  const hasTopic = titled === task;
  const fill = [
    `Subject and level: ${subject ? `${subject}, [e.g. Grade 11, first-year university]` : "[e.g. Grade 11 English, first-year university History]"}`,
    ...(hasMaterial(raw)
      ? []
      : [
          hasTopic
            ? "Essay question (optional): [paste it exactly, if your teacher gave one]"
            : "Essay question: [paste it exactly as your teacher gave it]",
        ]),
    "Length: [e.g. 1,000 words]",
    "Citation style: [e.g. APA 7, MLA, Harvard, or none]",
    "Sources to use (optional): [readings from class, or \"find credible sources\"]",
    "My own view or ideas (optional): [your argument, examples, or points to include]",
  ];
  return [
    `Act as ${article(role)} ${role}.`,
    block(titled),
    `Requirements:\n${bullets([
      "Open with an introduction that ends in a clear thesis.",
      "Give each body paragraph one main point, backed by evidence and explained clearly.",
      "Close with a conclusion that answers the question; no new points.",
      "Write at the level and length below, in a clear academic tone, and cite sources in the style below. Don't invent sources, quotes, or statistics.",
      "After the essay, add a short outline (one line per paragraph) so I can check the argument and rework it in my own words.",
    ])}`,
    `${FILL_IN}\n${bullets(fill)}`,
    ASK_FIRST,
  ].join("\n\n");
}

/** "do this assignment" says nothing about it; say what's wanted instead. */
const VAGUE_ASSIGNMENT =
  /^(?:do|complete|solve|finish|answer|help (?:me )?with)\s+(?:(?:this|my|the|these|all)\s+(?:[\w-]+\s+){0,2}?)?(?:assignments?|homework|home work|coursework|worksheets?|questions?|problems?)(?:\s+for me)?[.!?]?$/i;

function assignmentTemplate(task: string, raw: string): string {
  const subject = detectSubject(raw);
  const role = subject ? `patient ${subject} tutor` : "patient, expert tutor";
  const line = VAGUE_ASSIGNMENT.test(task) ? "Help me complete this assignment, and make sure I understand each answer." : task;
  const fill = [
    `Subject and level: ${subject ? `${subject}, [e.g. Grade 10, first-year university]` : "[e.g. Grade 10 Math, first-year university Accounting]"}`,
    ...(hasMaterial(raw) ? [] : ["The assignment: [paste the questions or the brief exactly as given]"]),
    "What's required: [e.g. word count, show working, format, due date]",
    "Where I'm stuck (optional): [what you've tried, or the part you don't understand]",
  ];
  return [
    `Act as ${article(role)} ${role}.`,
    block(line),
    `Requirements:\n${bullets([
      "Go through the questions in order, numbered as in the assignment.",
      "For each one, explain the key idea in a sentence or two, show the working step by step, then give the final answer clearly.",
      "Point out the common mistakes to avoid.",
      "End with 2 or 3 practice questions like these, with answers at the very end, so I can check that I understood.",
    ])}`,
    `${FILL_IN}\n${bullets(fill)}`,
    ASK_FIRST,
  ].join("\n\n");
}

/** An assignment that's a piece of writing on a topic ("digital marketing tools in the age of AI"). */
function writtenAssignmentTemplate(task: string, raw: string): string {
  const subject = detectSubject(raw);
  const role = subject ? `expert ${subject} writer and academic tutor` : "expert academic writer and tutor";
  const fill = [
    `Subject and level: ${subject ? `${subject}, [e.g. Grade 12, first-year university]` : "[e.g. Grade 12 Business, first-year university Marketing]"}`,
    ...(hasMaterial(raw) ? [] : ["The brief or question (optional): [paste it exactly, if your teacher gave one]"]),
    "Length: [e.g. 1,500 words]",
    "Citation style: [e.g. APA 7, MLA, Harvard, or none]",
    "Points it must cover (optional): [anything your teacher asked for]",
  ];
  return [
    `Act as ${article(role)} ${role}.`,
    block(task),
    `Requirements:\n${bullets([
      "Structure it as a proper assignment: an introduction, sections with clear headings, and a conclusion.",
      "Use current, real examples and explain why each one matters; define key terms the first time you use them.",
      "Write at the level and length below, in clear, simple language, and cite sources in the style below. Don't invent sources, quotes, or statistics.",
      "After it, add a short outline of the main points so I can check it and rework it in my own words.",
    ])}`,
    `${FILL_IN}\n${bullets(fill)}`,
    ASK_FIRST,
  ].join("\n\n");
}

/** Researching a topic: what it is, the key points, real sources, at the student's level. */
function researchTemplate(task: string, raw: string): string {
  const subject = detectSubject(raw);
  const role = subject ? `expert ${subject} researcher and tutor` : "expert researcher and tutor";
  return [
    `Act as ${article(role)} ${role}.`,
    block(task),
    `Requirements:\n${bullets([
      "Start with a short overview in plain words, then cover the key points under clear headings.",
      "Explain the key terms, and give a real example or two.",
      "Back the main points with credible sources (textbooks, journals, government or university sites) and list them at the end, with links where you can. Don't invent sources, quotes, or statistics, and say when something is uncertain or debated.",
      "Finish with a short summary I can turn into my own notes or assignment.",
    ])}`,
    `${FILL_IN}\n${bullets([
      "What it's for: [e.g. a class report, a presentation, exam revision]",
      `My level: ${subject ? "[e.g. Grade 10, first-year university]" : "[subject and level, e.g. Grade 10 Biology, first-year university]"}`,
      "Length: [e.g. one page of notes, 1,000 words, 10 slides]",
      "Questions to answer or angle to take (optional): [what your teacher asked for]",
      "Citation style (optional): [e.g. APA 7, MLA, Harvard]",
    ])}`,
    ASK_FIRST,
  ].join("\n\n");
}

function studyTemplate(task: string, raw: string): string {
  const subject = detectSubject(raw);
  const role = subject ? `patient ${subject} tutor` : "patient, expert tutor";
  const exam = /\b(?:exams?|midterms?|finals|test|quiz)\b/i.test(raw);
  return [
    `Act as ${article(role)} ${role}.`,
    block(task),
    `Requirements:\n${bullets([
      "Start with the big picture in plain words, then build up one idea at a time.",
      "Use a simple example or analogy for each new idea.",
      exam
        ? "Focus on what's most likely to come up in the exam, and show how to answer a typical question."
        : "After each part, ask me one short question to check I've understood, and wait for my answer before going on.",
      "Finish with a short summary I can use as revision notes.",
    ])}`,
    `${FILL_IN}\n${bullets([
      `My level: ${subject ? "[e.g. complete beginner, Grade 12, revising for an exam]" : "[subject and level, e.g. Grade 12 Biology, complete beginner]"}`,
      "What I already know (optional): [anything you've covered so far]",
      exam ? "Exam date and topics: [date, and the chapters or topics it covers]" : "My goal: [e.g. pass Friday's quiz, understand it well enough to explain it]",
    ])}`,
    ASK_FIRST,
  ].join("\n\n");
}

function conciseTemplate(task: string, raw: string, intent: Intent): string {
  // Something to make gets short guidance for the thing itself; a question gets "answer directly".
  if (intent === "visual") {
    const kind = visualKind(raw);
    const offer = offerText(raw);
    const tips =
      kind === "logo"
        ? ["Simple and recognizable at small sizes.", "Works in one color.", "One distinctive idea, no clichés."]
        : kind === "layout"
          ? [
              offer ? `Make "${offer}" the biggest, boldest text.` : "Make the headline the biggest, boldest text.",
              PROMO.test(raw) ? "Show the product clearly, with one short call to action." : "One focal point and very little text.",
              "Clean layout, strong contrast, every word spelled exactly as given.",
            ]
          : ["One clear subject and a simple composition.", "Consistent style, lighting, and colors.", "No text unless asked for."];
    return [task, `Keep it simple:\n${bullets(tips)}`].join("\n\n");
  }
  if (intent === "research") {
    return [
      task,
      "Answer directly and concisely:\n" +
        bullets(["The key points under short headings, in plain words.", "One real example.", "Credible sources at the end; don't invent any."]),
    ].join("\n\n");
  }
  if (intent === "essay" || (intent === "assignment" && WRITTEN_ASSIGNMENT.test(task))) {
    const essay = intent === "essay";
    return [
      essay ? withTopic(task) : task,
      "Keep it tight:\n" +
        bullets([
          `Return only the ${essay ? "essay" : "assignment"}, with no preamble or notes.`,
          essay
            ? "A clear thesis, one point per paragraph, and a conclusion; don't invent sources."
            : "An introduction, sections with headings, and a conclusion; real examples, no invented sources.",
          `Length and level: [e.g. ${essay ? "800 words, Grade 11" : "1,000 words, first-year university"}]`,
        ]),
      ASK_FIRST_SHORT,
    ].join("\n\n");
  }
  if (intent === "assignment" || intent === "study") {
    const vague = intent === "assignment" && VAGUE_ASSIGNMENT.test(task);
    return [
      vague ? "Complete this assignment: [paste the questions here]" : task,
      "Answer directly and concisely:\n" +
        bullets(
          intent === "assignment"
            ? ["Number each answer as in the assignment.", "Show only the key steps of the working.", "Explain a step only where it's not obvious."]
            : ["Explain it in plain words with one example.", "Keep it short enough to revise from.", "No preamble."],
        ),
      ...(vague ? [ASK_FIRST_SHORT] : []),
    ].join("\n\n");
  }
  if (intent === "writing" || intent === "email") {
    return [
      task,
      "Keep it tight:\n" +
        bullets([
          "Return only the finished text, with no preamble or notes.",
          "Short sentences, plain words, no filler.",
          "One clear point and, if it fits, one call to action.",
        ]),
    ].join("\n\n");
  }
  return [
    task,
    "Answer directly and concisely:\n" +
      bullets([
        "Lead with the answer; no preamble or restating the question.",
        "Use short bullet points where they help.",
        "Skip caveats unless they change the answer.",
      ]),
  ].join("\n\n");
}
