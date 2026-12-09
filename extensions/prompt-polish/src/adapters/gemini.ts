import type { SiteAdapter } from "./types";

/** Gemini: a Quill editor (.ql-editor) inside the <rich-textarea> element. */
export const gemini: SiteAdapter = {
  key: "gemini.google.com",
  label: "Gemini",
  hosts: ["gemini.google.com"],
  inputSelectors: [
    'rich-textarea .ql-editor[contenteditable="true"]',
    '.ql-editor[contenteditable="true"]',
    'div[contenteditable="true"][role="textbox"]',
  ],
  composerSelectors: [".input-area", "input-area-v2", ".text-input-field"],
};
