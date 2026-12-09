import type { SiteAdapter } from "./types";

/** DeepSeek: a React-controlled <textarea id="chat-input">. */
export const deepseek: SiteAdapter = {
  key: "chat.deepseek.com",
  label: "DeepSeek",
  hosts: ["chat.deepseek.com"],
  inputSelectors: ["textarea#chat-input", "textarea[placeholder]", "textarea"],
};
