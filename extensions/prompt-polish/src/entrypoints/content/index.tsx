import { createRoot, type Root } from "react-dom/client";
import { adapterFor } from "../../adapters";
import { FloatingPill } from "../../components/FloatingPill";
import { extensionServices } from "../../lib/extension-services";
import "./pill.css";

/**
 * Runs on the five chat sites only. Mounts the floating pill in a shadow root at the end of <body>;
 * the pill finds the prompt box itself and follows it as the site swaps chats (components/usePromptBox.ts).
 * Nothing here makes a network request: token counts and API calls go through the background worker.
 */
export default defineContentScript({
  matches: [
    "https://chatgpt.com/*",
    "https://claude.ai/*",
    "https://gemini.google.com/*",
    "https://www.perplexity.ai/*",
    "https://chat.deepseek.com/*",
  ],
  cssInjectionMode: "ui",
  runAt: "document_idle",

  async main(ctx) {
    const adapter = adapterFor(location.hostname);
    if (!adapter) return;

    const ui = await createShadowRootUi<Root>(ctx, {
      name: "prompt-polish-pill",
      position: "inline",
      anchor: "body",
      append: "last",
      isolateEvents: true,
      onMount(container) {
        const root = createRoot(container);
        root.render(<FloatingPill adapter={adapter} services={extensionServices} />);
        return root;
      },
      onRemove(root) {
        root?.unmount();
      },
    });
    ui.mount();

    // If the site re-renders <body> and drops the pill, put it back.
    ctx.setInterval(() => {
      if (!ui.shadowHost.isConnected) {
        ui.remove();
        ui.mount();
      }
    }, 2000);
  },
});
