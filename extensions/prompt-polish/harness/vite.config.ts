import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

/**
 * A local test page (npm run harness → http://localhost:5174) with the four kinds of editor the chat sites
 * use: a React-controlled textarea (DeepSeek), ProseMirror (ChatGPT, Claude), Quill (Gemini) and Lexical
 * (Perplexity). It checks that text replacement updates each editor's own model, not just the screen,
 * and shows the floating pill on top of them with stubbed extension services.
 * /popup.html shows the toolbar popup with an in-memory store, /showcase.html the pill on a made-up chat page,
 * and /store.html frames those for the Chrome Web Store (harness/make-images.py builds this config to
 * harness/dist/ for the site's and the store's images).
 */
export default defineConfig({
  root: import.meta.dirname,
  publicDir: resolve(import.meta.dirname, "../public"),
  plugins: [react(), tailwindcss()],
  server: { port: 5174, strictPort: true },
  build: {
    chunkSizeWarningLimit: 1000, // a test page: one big bundle is fine
    rolldownOptions: {
      input: {
        index: resolve(import.meta.dirname, "index.html"),
        popup: resolve(import.meta.dirname, "popup.html"),
        showcase: resolve(import.meta.dirname, "showcase.html"),
        store: resolve(import.meta.dirname, "store.html"),
      },
    },
  },
});
