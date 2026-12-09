/**
 * Reading and replacing the text in a chat site's prompt box without breaking the site's own editor.
 *
 * The prompt boxes are a React-controlled <textarea> (DeepSeek) or a rich-text editor on a contenteditable
 * div: ProseMirror (ChatGPT, Claude), Quill (Gemini) or Lexical (Perplexity). Each keeps its own model of the
 * text, so writing `.value` or `.innerText` would change the screen but not the model: the Send button
 * stays disabled and the next keystroke brings the old text back. Instead, the text goes in the way typing
 * or pasting would, through `execCommand('insertText')` or a paste event, which every editor listens to.
 */

export type ReplaceStrategy = "insertText" | "paste" | "lines";

export function isTextField(el: Element): el is HTMLTextAreaElement | HTMLInputElement {
  return el instanceof HTMLTextAreaElement || (el instanceof HTMLInputElement && el.type === "text");
}

export function isEditable(el: Element | null): el is HTMLElement {
  if (!el || !(el instanceof HTMLElement)) return false;
  return isTextField(el) || el.isContentEditable;
}

/** On screen and big enough to be a prompt box (not a 0×0 shadow field). */
export function isVisible(el: Element): boolean {
  const r = el.getBoundingClientRect();
  if (r.width < 40 || r.height < 12) return false;
  const cs = getComputedStyle(el);
  return cs.visibility !== "hidden" && cs.display !== "none";
}

/** document.activeElement, looking inside open shadow roots. */
export function deepActiveElement(): Element | null {
  let el = document.activeElement;
  while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
  return el;
}

/* ------------------------------------------------------------------------------------------------ */
/* Read                                                                                              */
/* ------------------------------------------------------------------------------------------------ */

const BLOCK = /^(?:P|DIV|H[1-6]|PRE|BLOCKQUOTE|UL|OL|LI|TABLE)$/;

/** The prompt as plain text, one line per paragraph. */
export function readText(el: HTMLElement): string {
  if (isTextField(el)) return el.value;

  const blocks = Array.from(el.children) as HTMLElement[];
  if (blocks.length && blocks.every((b) => BLOCK.test(b.tagName))) {
    return blocks.map(blockText).join("\n");
  }
  return stripOneNewline(el.innerText);
}

function blockText(block: HTMLElement): string {
  if (block.tagName === "PRE") return stripOneNewline(block.textContent ?? "");
  if (block.tagName === "UL" || block.tagName === "OL") {
    return Array.from(block.children)
      .map((li) => stripOneNewline((li as HTMLElement).innerText))
      .join("\n");
  }
  // An empty paragraph is <p><br></p>; its innerText is "\n", which is one empty line, not two.
  const text = block.innerText;
  return text === "\n" ? "" : stripOneNewline(text);
}

function stripOneNewline(s: string): string {
  return s.endsWith("\n") ? s.slice(0, -1) : s;
}

/* ------------------------------------------------------------------------------------------------ */
/* Replace                                                                                           */
/* ------------------------------------------------------------------------------------------------ */

/**
 * Replace everything in the prompt box with `text`. Resolves to the strategy that worked once the box reads
 * back the same text, or null if none did. `strategies` is tried in order; each one starts again from
 * "select everything".
 */
export async function replaceText(
  el: HTMLElement,
  text: string,
  strategies: ReplaceStrategy[] = ["insertText", "paste", "lines"],
): Promise<ReplaceStrategy | "setter" | null> {
  el.focus({ preventScroll: true });

  if (isTextField(el)) return replaceInTextField(el, text);

  for (const strategy of strategies) {
    selectAll(el);
    // Lexical copies the DOM selection into its own on the async `selectionchange` event; insert before
    // that and it types at the old caret instead of replacing everything.
    await settle();
    if (strategy === "insertText") insert(text);
    else if (strategy === "paste") paste(el, text);
    else insertLines(text);
    await settle();
    if (sameText(readText(el), text)) return strategy;
  }
  return null;
}

function replaceInTextField(el: HTMLTextAreaElement | HTMLInputElement, text: string): "insertText" | "setter" | null {
  el.select();
  // A real edit: React sees the input event, the Send button wakes up, and Ctrl+Z works natively.
  insert(text);
  if (el.value === text) return "insertText";

  // Some fields ignore execCommand. React's value tracker ignores `el.value = …`, so use the prototype's
  // setter and announce the change with an input event.
  const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto, "value")?.set?.call(el, text);
  el.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertReplacementText", data: text }));
  return el.value === text ? "setter" : null;
}

function selectAll(el: HTMLElement) {
  const selection = el.ownerDocument.getSelection();
  if (!selection) return;
  const range = el.ownerDocument.createRange();
  range.selectNodeContents(el);
  selection.removeAllRanges();
  selection.addRange(range);
}

function insert(text: string) {
  // execCommand is deprecated but still the only way to make an edit that every editor treats as typing.
  if (text === "") document.execCommand("delete", false);
  else document.execCommand("insertText", false, text);
}

function paste(el: HTMLElement, text: string) {
  const data = new DataTransfer();
  data.setData("text/plain", text);
  el.dispatchEvent(new ClipboardEvent("paste", { clipboardData: data, bubbles: true, cancelable: true, composed: true }));
}

function insertLines(text: string) {
  const lines = text.split("\n");
  lines.forEach((line, i) => {
    if (i > 0) document.execCommand("insertParagraph", false);
    if (line) document.execCommand("insertText", false, line);
    else if (i === 0) document.execCommand("delete", false);
  });
}

/**
 * Let the editor catch up: ProseMirror, Quill and Lexical update their model in a microtask, and Lexical
 * reads a new selection on the `selectionchange` task. A timer, not requestAnimationFrame, which stops in
 * a tab that isn't visible.
 */
function settle(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 10));
}

/** Same text, ignoring non-breaking spaces and trailing spaces at line ends (editors differ on those). */
export function sameText(a: string, b: string): boolean {
  const norm = (s: string) =>
    s
      .replace(/\u00A0/g, " ")
      .replace(/[ \t]+$/gm, "")
      .replace(/\n+$/, "");
  return norm(a) === norm(b);
}

/* ------------------------------------------------------------------------------------------------ */
/* Layout and theme                                                                                  */
/* ------------------------------------------------------------------------------------------------ */

/**
 * The visible box around the prompt (border or background, rounded corners): the pill sits on its corner.
 * Falls back to the prompt box itself.
 */
export function findComposer(input: HTMLElement): HTMLElement {
  const own = input.getBoundingClientRect();
  let n = input.parentElement;
  for (let depth = 0; n && n !== document.body && depth < 10; depth++, n = n.parentElement) {
    const r = n.getBoundingClientRect();
    if (r.width > window.innerWidth * 0.98 || r.height > Math.max(window.innerHeight * 0.8, own.height + 400)) break;
    const cs = getComputedStyle(n);
    const framed =
      parseFloat(cs.borderTopWidth) > 0 || !isTransparent(cs.backgroundColor) || cs.boxShadow !== "none";
    if (framed && parseFloat(cs.borderTopLeftRadius) >= 8 && r.width >= own.width) return n;
  }
  return input;
}

/** True on a dark page, judged from the background actually behind the prompt box. */
export function isDarkBehind(el: Element): boolean {
  for (let n: Element | null = el; n; n = n.parentElement) {
    const rgba = parseColor(getComputedStyle(n).backgroundColor);
    if (rgba && rgba[3] > 0.5) return luminance(rgba) < 0.4;
  }
  const html = document.documentElement;
  const hint = `${html.className} ${document.body?.className ?? ""} ${html.dataset.theme ?? ""} ${html.dataset.mode ?? ""}`;
  if (/\bdark/i.test(hint)) return true;
  if (/\blight/i.test(hint)) return false;
  return matchMedia("(prefers-color-scheme: dark)").matches;
}

function isTransparent(color: string): boolean {
  const rgba = parseColor(color);
  return !rgba || rgba[3] === 0;
}

function parseColor(color: string): [number, number, number, number] | null {
  const m = color.match(/rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)/);
  if (!m) return null;
  const alpha = m[4] === undefined ? 1 : m[4].endsWith("%") ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
  return [Number(m[1]), Number(m[2]), Number(m[3]), alpha];
}

function luminance([r, g, b]: [number, number, number, number]): number {
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}
