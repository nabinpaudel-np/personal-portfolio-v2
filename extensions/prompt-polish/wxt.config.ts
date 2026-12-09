import { defineConfig } from "wxt";
import tailwindcss from "@tailwindcss/vite";

/**
 * Prompt Polish & Token Saver. Manifest V3, no server: the content script (src/entrypoints/content) runs
 * only on the five chat sites it lists in `matches`, and the API hosts below are requested at runtime, only
 * when someone saves their own API key in the popup.
 */
export default defineConfig({
  srcDir: "src",
  // Not the default .output/: Chrome's "Load unpacked" picker hides dot-folders on macOS.
  outDir: "dist",
  modules: ["@wxt-dev/module-react"],
  vite: () => ({ plugins: [tailwindcss()] }),
  manifest: {
    name: "Prompt Polish & Token Saver",
    description:
      "Turn rough prompts into clear, structured ones and trim filler from long prompts on AI chat sites. Runs in your browser.",
    homepage_url: "https://paudelnabin.com.np/apps/prompt-polish",
    // The popup's Tailwind v4 CSS needs Chrome 111+ (cascade layers, @property, color-mix).
    minimum_chrome_version: "111",
    permissions: ["storage"],
    optional_host_permissions: [
      "https://generativelanguage.googleapis.com/*",
      "https://api.openai.com/*",
      "https://api.anthropic.com/*",
    ],
    action: { default_title: "Prompt Polish & Token Saver" },
  },
});
