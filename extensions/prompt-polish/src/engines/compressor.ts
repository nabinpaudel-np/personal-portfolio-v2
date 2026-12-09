/**
 * Token Saver: a deterministic clean-up pass for long prompts. It runs in the page, synchronously, and makes
 * no network requests.
 *
 *   1. Protect: code blocks, inline code, URLs, emails, quoted strings and template variables are swapped
 *      for placeholders, so nothing below can touch them.
 *   2. Tidy: line endings, invisible characters, trailing spaces, runs of spaces and blank lines, and lines
 *      repeated back to back.
 *   3. Prune: fixed filler phrases ("I would like you to", "in order to", "Thanks in advance!"). Every rule is a
 *      whole phrase, never a lone word, so nouns, numbers and negations ("not", "never", "don't") survive.
 *   4. Restore the protected parts exactly as they were.
 */

const OPEN = "\uE000";
const CLOSE = "\uE001";
const PLACEHOLDER = /\uE000(\d+)\uE001/g;

export type CompressResult = {
  text: string;
  /** False when there was nothing to trim. */
  changed: boolean;
};

export function compress(input: string): CompressResult {
  // The placeholders use two private-use characters; if the text already has them, leave it alone.
  if (!input.trim() || input.includes(OPEN) || input.includes(CLOSE)) return { text: input, changed: false };

  const normalized = input.replace(/\r\n?/g, "\n");
  const { text: shielded, parts } = protect(normalized);
  const tidied = tidy(shielded, mentionsMarkup(normalized));
  const pruned = prune(tidied);
  // No final trim: a code block at the very end keeps its trailing spaces. tidy() already drops
  // blank lines at both ends.
  const text = restore(pruned, parts);

  return { text, changed: text !== input.trim() };
}

/* ------------------------------------------------------------------------------------------------ */
/* 1. Protect                                                                                        */
/* ------------------------------------------------------------------------------------------------ */

const PROTECT: RegExp[] = [
  // Fenced code (``` or ~~~), up to the matching fence or, if it's never closed, the end of the text.
  /(?:^|(?<=\n))[ \t]*(`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:\n[ \t]*\1[ \t]*(?=\n|$)|$)/g,
  // Inline code: ``code with ` inside`` and `code`.
  /``[^\n]+?``/g,
  /`[^`\n]+`/g,
  // URLs and emails.
  /\b(?:https?:\/\/|www\.)[^\s<>"'`]*[^\s<>"'`.,;:!?)\]}]/gi,
  /\b[\w.+-]+@[\w-]+(?:\.[\w-]+)+\b/g,
  // Quoted strings on one line.
  /"[^"\n]{1,500}"/g,
  /“[^”\n]{1,500}”/g,
  // Template variables: {{name}}, ${name}, {name}, $NAME, %s.
  /\{\{[^{}\n]*\}\}/g,
  /\$\{[^{}\n]*\}/g,
  /\{[A-Za-z_][\w.-]*\}/g,
  /\$[A-Z_][A-Z0-9_]*\b/g,
  /%[sdif]\b/g,
];

function protect(input: string): { text: string; parts: string[] } {
  const parts: string[] = [];
  let text = input;
  for (const pattern of PROTECT) {
    text = text.replace(pattern, (match) => `${OPEN}${parts.push(match) - 1}${CLOSE}`);
  }
  return { text, parts };
}

function restore(text: string, parts: string[]): string {
  // A quoted string can hold a URL placeholder, so restore until none are left.
  let out = text;
  for (let i = 0; i < 4 && out.includes(OPEN); i++) {
    out = out.replace(PLACEHOLDER, (_, n: string) => parts[Number(n)] ?? "");
  }
  return out;
}

/* ------------------------------------------------------------------------------------------------ */
/* 2. Tidy                                                                                           */
/* ------------------------------------------------------------------------------------------------ */

/** Prompts about markup keep their empty tags: "why does <span></span> collapse?" is the question. */
function mentionsMarkup(text: string): boolean {
  return /\b(?:html|css|jsx|tsx|dom|markup|xml|svg|react|vue|angular|tag|tags|element)\b/i.test(text);
}

function tidy(text: string, keepTags: boolean): string {
  let t = text
    // Zero-width space, word joiner, byte-order mark, soft hyphen. (Joiners inside emoji and scripts stay.)
    .replace(/[\u200B\u2060\uFEFF\u00AD]/g, "")
    .replace(/\u00A0/g, " ");

  if (!keepTags) {
    t = t
      .replace(/<(p|span|b|i|em|strong|u|font|div)(?:\s[^>]*)?>\s*<\/\1>/gi, "")
      .replace(/&nbsp;/gi, " ");
  }

  const out: string[] = [];
  let previous: string | null = null;
  for (const raw of t.split("\n")) {
    const indent = raw.match(/^[ \t]*/)![0];
    // Collapse runs of spaces after the indent (tabs stay: they may separate table columns).
    const line = (indent + raw.slice(indent.length).replace(/ {2,}/g, " ")).replace(/[ \t]+$/, "");

    if (line === "") {
      // At most one blank line in a row.
      if (out.length && out[out.length - 1] !== "") out.push("");
      previous = null;
      continue;
    }
    // The same line twice in a row (a double paste) is kept once.
    if (previous !== null && line.trim() === previous) continue;
    out.push(line);
    previous = line.trim();
  }
  while (out.length && out[out.length - 1] === "") out.pop();
  return out.join("\n");
}

/* ------------------------------------------------------------------------------------------------ */
/* 3. Prune                                                                                          */
/* ------------------------------------------------------------------------------------------------ */

/** Whole sentences that carry no instruction. */
const DROP_SENTENCES: RegExp[] = [
  /^(?:thanks|thank you|thx|ty)(?: (?:so|very) much| a lot| again)?(?: in advance)?(?: for (?:your|the|any) help)?[.!]*$/i,
  /^(?:any|your) (?:help|assistance|input) (?:would be|is|will be) (?:greatly |much |really |very much )?appreciated[.!]*$/i,
  /^I hope (?:this|that|it) makes sense[.!]*$/i,
  /^(?:please )?let me know if you (?:need|have|want|require) (?:any )?(?:more |further |additional |other )?(?:info|information|details|context|questions|clarification)[.!]*$/i,
  /^(?:hi|hello|hey|greetings)(?: there)?(?: (?:chatgpt|claude|gemini|perplexity|deepseek|ai|assistant))?[,!.]*$/i,
  /^(?:I )?hope you(?:'re| are) (?:doing )?(?:well|good|great)(?: today)?[.!]*$/i,
];

/**
 * Phrases that only wrap the request, removed from the start of a sentence. The ones marked `question`
 * turn "Can you explain X?" into "Explain X." so the trailing "?" becomes a period.
 */
const LEADS: { pattern: RegExp; question?: boolean; firstOnly?: boolean }[] = [
  { pattern: /^(?:hi|hello|hey|dear)(?: there)?(?: (?:chatgpt|claude|gemini|perplexity|deepseek|ai|assistant))?[,!.]\s*/i, firstOnly: true },
  { pattern: /^(?:so|ok(?:ay)?|well|alright|right),\s*/i },
  { pattern: /^so\s+(?=[a-z])/i },
  { pattern: /^basically,?\s+(?:what I(?:'m| am) (?:trying|wanting|going) to (?:say|ask) is,?\s+(?:that\s+)?)?/i },
  { pattern: /^what I(?:'m| am) (?:trying|wanting) to (?:say|ask|do) (?:here )?is,?\s+(?:that\s+)?/i },
  { pattern: /^I(?:'d| would) (?:really )?(?:like|love) (?:for )?you to\s+(?:please\s+)?/i },
  { pattern: /^I (?:want|need) you to\s+(?:please\s+)?/i },
  { pattern: /^I(?:'m| am| was) (?:just )?wondering if you (?:could|can|would)\s+(?:please\s+)?/i, question: true },
  { pattern: /^(?:could|can|would|will) you (?:(?:please|kindly),?\s+)?(?!not\b)(?=[a-z])/i, question: true },
  { pattern: /^(?:please|kindly),?\s+(?:note that\s+)?/i },
  { pattern: /^note that\s+/i },
  { pattern: /^it(?:'s| is) (?:important|worth noting|worth mentioning|crucial) to (?:note|mention|remember|understand) that\s+/i },
  { pattern: /^it(?:'s| is) worth (?:noting|mentioning) that\s+/i },
  { pattern: /^it should be noted that\s+/i },
  { pattern: /^just to (?:give you|provide) (?:some )?(?:context|background),?\s+/i },
  { pattern: /^as (?:I|I've|I have) (?:mentioned|said|noted|explained) (?:before|earlier|above|previously),?\s+/i },
  { pattern: /^(?:to be honest|honestly|frankly),\s*/i },
  { pattern: /^(?:needless to say|it goes without saying that|as a matter of fact|at the end of the day|for all intents and purposes),?\s+/i },
];

/** Wordy phrases swapped for a shorter one anywhere in a sentence. */
const INLINE: [RegExp, string][] = [
  [/\bin order to\b/gi, "to"],
  [/\bso as to\b/gi, "to"],
  [/\bin order for\b/gi, "for"],
  [/\b(?:due to|owing to|because of|in light of) the fact that\b/gi, "because"],
  [/\b(?:despite|in spite of) the fact that\b/gi, "although"],
  [/\bin the event that\b/gi, "if"],
  [/\bat (?:this|the present) (?:point in )?time\b/gi, "now"],
  [/\bfor the purpose of\b/gi, "for"],
  [/\b(?:with|in) regards? to\b/gi, "about"],
  [/\ba (?:large|great|huge) number of\b/gi, "many"],
  [/\bthe (?:vast )?majority of\b/gi, "most"],
  [/\b(?:is|are) able to\b/gi, "can"],
  [/\b(?:has|have) the (?:ability|capability) to\b/gi, "can"],
  [/\bin the near future\b/gi, "soon"],
  [/\bon a daily basis\b/gi, "daily"],
  [/\bon a weekly basis\b/gi, "weekly"],
  [/\bon a monthly basis\b/gi, "monthly"],
  [/\bon a regular basis\b/gi, "regularly"],
  [/\beach and every\b/gi, "every"],
  [/\bfirst and foremost\b/gi, "first"],
  [/\bwhether or not\b/gi, "whether"],
  [/\buntil such time as\b/gi, "until"],
  [/\bmake sure that\b/gi, "make sure"],
  // Filler mid-sentence.
  [/,?\s*\b(?:it goes without saying|needless to say)\b,?/gi, ""],
  [/\b(?:basically|literally|actually),?\s+/gi, ""],
  // "really", including doubled ("really, really short"), so no stray comma is left behind.
  [/\breally(?:,?\s+really)*\s+(?=\w)/gi, ""],
  // Politeness tied to a request ("could you please", "..., please."). "Please the client" is a verb and stays.
  [/\b((?:could|can|would|will) you)\s+(?:please|kindly)\b/gi, "$1"],
  [/,?\s+please(?=\s*[.!?]|\s*$)/gi, ""],
  [/\bplease,\s*/gi, ""],
];

/** A line that reads like code or a table: leave its words alone. */
function looksLikeCode(line: string): boolean {
  return (
    /^(?: {4}|\t)/.test(line) ||
    /^\s*\|/.test(line) ||
    /[{};]\s*$|=>|::|\(\)|<\/?\w+[^>]*>|^\s*(?:import|export|const|let|var|def|class|function|return|if|for|while)\b/.test(line)
  );
}

function prune(text: string): string {
  let firstSentence = true;
  const lines = text.split("\n").map((line) => {
    if (line.trim() === "" || looksLikeCode(line)) {
      if (line.trim()) firstSentence = false;
      return line;
    }
    // Keep a list marker ("- ", "2. ") in front of whatever is left.
    const marker = line.match(/^\s*(?:[-*+•]|\d+[.)])\s+/)?.[0] ?? line.match(/^\s*/)![0];
    const body = line.slice(marker.length);

    const sentences = body.split(/(?<=[.!?])\s+(?=\S)/).map((sentence) => {
      const out = pruneSentence(sentence, firstSentence);
      firstSentence = false;
      return out;
    });

    const kept = sentences.filter((s) => s.trim() !== "").join(" ");
    if (kept === "") return null; // the whole line was filler
    return marker + cleanSpacing(kept);
  });
  // A dropped line can leave a blank line at either end or two in a row.
  return lines
    .filter((l): l is string => l !== null)
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/^\n+|\n+$/g, "");
}

/** A sentence with no instruction in it, including sign-offs joined by commas ("Thanks in advance, any help is appreciated!"). */
function isFiller(sentence: string): boolean {
  const filler = (part: string) => DROP_SENTENCES.some((re) => re.test(part));
  if (filler(sentence)) return true;
  const parts = sentence.replace(/[.!]+$/, "").split(/\s*[,;]\s*(?:and\s+)?|\s+(?:and|[-–—])\s+/).filter(Boolean);
  return parts.length > 1 && parts.every(filler);
}

function pruneSentence(sentence: string, isFirst: boolean): string {
  let s = sentence.trim();
  if (isFiller(s)) return "";

  let changedLead = false;
  let wasQuestion = false;
  for (let pass = 0; pass < 5; pass++) {
    const before = s;
    for (const lead of LEADS) {
      if (lead.firstOnly && !isFirst) continue;
      const next = s.replace(lead.pattern, "");
      if (next !== s && next.trim() !== "") {
        s = next;
        changedLead = true;
        if (lead.question) wasQuestion = true;
      }
    }
    if (s === before) break;
  }

  for (const [pattern, replacement] of INLINE) {
    s = s.replace(pattern, (match, ...groups) => {
      const out = replacement.replace(/\$1/g, typeof groups[0] === "string" ? groups[0] : "");
      return matchCase(match, out);
    });
  }

  if (wasQuestion) s = s.replace(/\?(\s*)$/, ".$1");
  if (changedLead) s = capitalize(s);
  return s;
}

/** Keep a capital letter when the replaced phrase started with one ("In order to" → "To"). */
function matchCase(original: string, replacement: string): string {
  if (!replacement) return replacement;
  const first = original.trimStart()[0];
  return first && first === first.toUpperCase() && first !== first.toLowerCase()
    ? replacement.charAt(0).toUpperCase() + replacement.slice(1)
    : replacement;
}

/** Capitalize the first word, unless it has its own casing ("iPhone", "npm"). */
function capitalize(s: string): string {
  const word = s.match(/^[a-z][a-z'’-]*(?=[^a-zA-Z]|$)/)?.[0];
  if (!word) return s;
  if (/^(?:npm|npx|git|pip|ssh|sudo|cd|ls|curl|wget|yarn|pnpm|brew|docker|kubectl)$/.test(word)) return s;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function cleanSpacing(s: string): string {
  return s
    .replace(/ {2,}/g, " ")
    .replace(/ +([,.;:!?])/g, "$1")
    .replace(/^[,;:]\s*/, "")
    .replace(/,\s*([.!?])/g, "$1")
    .replace(/\(\s+/g, "(")
    .replace(/\s+\)/g, ")")
    .trim();
}
