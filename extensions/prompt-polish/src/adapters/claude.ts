import type { SiteAdapter } from "./types";

/** Claude: a ProseMirror (Tiptap) editor inside the composer's fieldset. */
export const claude: SiteAdapter = {
  key: "claude.ai",
  label: "Claude",
  hosts: ["claude.ai"],
  inputSelectors: [
    '[data-testid="chat-input"] [contenteditable="true"]',
    'fieldset div.ProseMirror[contenteditable="true"]',
    'div.ProseMirror[contenteditable="true"]',
    '[contenteditable="true"][aria-label*="prompt" i]',
  ],
  composerSelectors: ["fieldset"],
};
