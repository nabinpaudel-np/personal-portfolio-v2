import type { SiteAdapter } from "./types";

/** ChatGPT: a ProseMirror editor, #prompt-textarea, inside the composer form. */
export const chatgpt: SiteAdapter = {
  key: "chatgpt.com",
  label: "ChatGPT",
  hosts: ["chatgpt.com", "chat.openai.com"],
  inputSelectors: [
    '#prompt-textarea[contenteditable="true"]',
    'div.ProseMirror[contenteditable="true"]',
    "textarea#prompt-textarea",
  ],
  composerSelectors: ['[data-type="unified-composer"]', "form[data-type]", "form"],
};
