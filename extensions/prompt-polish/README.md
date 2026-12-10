# Prompt Polish & Token Saver

A Manifest V3 extension that puts a small pill above the prompt box on ChatGPT, Claude, Gemini, Perplexity and
DeepSeek. **Polish** turns a rough one-liner into a structured prompt; **Compress** trims filler from a long
one and shows roughly how many tokens it saves. Both run locally, with no server. Users who want an AI rewrite
can add their own Gemini, OpenAI or Anthropic key (BYOK); those calls go from the browser straight to that
provider.

Unlike the other extensions in this folder, this one has a build step: [WXT](https://wxt.dev) with TypeScript,
React and Tailwind.

## Develop

```bash
cd extensions/prompt-polish && npm install
```

| Command           | What it does                                                                 |
| ----------------- | ---------------------------------------------------------------------------- |
| `npm run dev`     | Opens a Chrome profile with the extension loaded and reloads it on save       |
| `npm run build`   | Production build into `dist/chrome-mv3/`                                  |
| `npm run zip`     | Build and zip for the Web Store (`dist/prompt-polish-<version>-chrome.zip`) |
| `npm test`        | Unit tests for the compressor and the local polisher (Vitest)                |
| `npm run compile` | Type check                                                                   |
| `npm run harness` | Test page at http://localhost:5174 (see below)                               |
| `npm run images`  | The images for the site's page, into `public/extensions/prompt-polish/`      |
| `npm run store-images` | The Chrome Web Store images, into `store/` (see Store listing below)     |

**Load the build by hand:** `npm run build`, open `chrome://extensions`, turn on **Developer mode**, click
**Load unpacked** and choose `extensions/prompt-polish/dist/chrome-mv3` (the build, not the source folder: it has the `manifest.json`). After a rebuild, press the reload
arrow on the extension's card and reload the chat tab.

### The harness

`npm run harness` serves a page with the four kinds of editor the sites use: a React-controlled textarea
(DeepSeek), ProseMirror (ChatGPT, Claude), Quill (Gemini) and Lexical (Perplexity), with the real pill mounted
on top and stand-in services. In the console, `await runHarness()` replaces the text in every editor with
one-line, templated, code and 60-line prompts, then puts the first back (what Undo does). It checks each one
on screen, in the editor's own model and with the Send button enabled. `setSettings({ polishMode: "byok",
byokApiKey: "x" })` switches the pill to the stubbed BYOK path (text containing "fail" returns an error), and
`document.body.classList.add("dark")` checks the dark theme. `/popup.html` shows the toolbar popup with an
in-memory store, `/showcase.html?scene=menu|polished|essay|compress` the pill on a made-up chat page, and
`/store.html?shot=polish|structured|students|compress|private|tile|marquee` each store image.

### Check on the real sites before publishing

The harness can't load the live sites, so on each of the five:

- The pill appears above the prompt box after typing, follows it when the page navigates to a new chat, and
  hides when the site is switched off in the popup.
- **Alt+P** polishes and **Alt+C** compresses; the Send button stays enabled and sends the new text;
  Enter still sends and Shift+Enter still adds a line.
- **Undo** (button or ⌘Z / Ctrl+Z within 5 seconds) brings back the exact original.
- Code blocks, links and `{variables}` come through untouched.
- On Perplexity, a long multi-line prompt stays in the box (Perplexity turns some long pastes into an
  attachment).
- Light and dark themes on each site.

If a site changes its markup, the selectors live in `src/adapters/<site>.ts`.

## How it's built

```
src/
├── entrypoints/
│   ├── background.ts        # service worker: token counting (gpt-tokenizer), stats, BYOK calls
│   ├── content/index.tsx    # mounts the pill in a shadow root on the five sites
│   ├── content/pill.css     # the pill's styles (px only: rem would follow the host page)
│   └── popup/               # toolbar popup: impact stats, site switches, engine and API key
├── adapters/                # per-site selectors, plus dom.ts: reading and replacing editor text
├── engines/
│   ├── compressor.ts        # protects code/links/variables, then trims filler (under 10 ms)
│   └── localPolisher.ts     # intent detection and the four prompt templates
├── components/              # FloatingPill.tsx and usePromptBox.ts (finds and tracks the prompt box)
└── lib/                     # settings and stats, BYOK providers, popup and pill services
```

- **Text replacement** never sets `.value` or `innerText`: it selects the box's text and inserts the new text
  with `execCommand("insertText")`, falling back to a synthetic paste, so each editor updates its own state.
- **Token counts** use the `o200k_base` encoding. Its ranks are 2 MB, so they live only in the background
  worker; the content script asks for counts by message.
- **Stats** count a change only once its Undo window has passed without an undo.
- **Icons** are drawn by `python3 extensions/make-icons.py` into `public/icon/`.

# Store listing

Text for the Chrome Web Store dashboard.

## Store listing tab

**Title** (from `wxt.config.ts`): Prompt Polish & Token Saver

**Summary** (from `wxt.config.ts`, 120 of 132 characters):
Turn rough prompts into clear, structured ones and trim filler from long prompts on AI chat sites. Runs in your browser.

**Description:**

```
I've watched a lot of people struggle with AI tools. Not because the tools are bad, but because writing a good prompt is hard, and nobody teaches it.

Take a student who uses Gemini for school. They type "do research on topic of use of photosynthesis" or "do assignment of digital marketing tools in age of AI" and press Enter. The AI has to guess everything that matters: their level, how long it should be, what it's for, which sources to trust. So the answer comes back generic, and they don't know why.

Prompt Polish & Token Saver fixes that without leaving the chat box. It won't write the perfect prompt for you, but in one click it turns a rushed one-liner into a much better one.

Start typing in ChatGPT, Claude, Gemini, Perplexity or DeepSeek and a small pill appears above the prompt box.

Polish (Alt+P) turns that one line into a proper brief. "do research on topic of use of photosynthesis" becomes a research brief for a biology tutor: an overview in plain words, the key points under headings, real sources listed at the end, and a summary to turn into notes. "do assignment of digital marketing tools in age of AI" becomes a written assignment with an introduction, headed sections, real examples and a conclusion. Typing in a hurry is fine: it recognises common misspellings like "assignemt".

Each brief lists what a good answer needs, such as your level, the length and the citation style, under "Fill in before sending". Leave one blank and the AI asks you for it before answering, or reply "skip" for a general answer.

It helps beyond school too: "write cold email for my saas" becomes a ready-to-send brief for a B2B SaaS copywriter. Pick a style from the pill's menu: General, Coding / Debug, Step-by-Step Reasoning, or Concise & Direct.

Compress (Alt+C) trims filler from long prompts, such as greetings, hedges, "in order to" and repeated lines, and shows about how many tokens you'll save before you click. Code blocks, links, numbers, quoted text and {variables} are never changed.

Changed your mind? Undo (Ctrl+Z, ⌘Z on a Mac) brings back exactly what you wrote.

Main features
• Works on ChatGPT, Claude, Gemini, Perplexity and DeepSeek, in light and dark mode
• Briefs for research, essays, assignments and studying, plus emails, writing, posters and logos, code, and analysis
• Instant local templates: no account, no server, nothing leaves your browser
• Token savings counted with OpenAI's tokenizer (other models count a little differently, so it's an estimate)
• Your impact in the popup: tokens saved and prompts polished, all time and this week
• Turn it on or off for each site
• Optional: polish with your own Gemini, OpenAI or Anthropic API key for an AI rewrite

Private by design
Polish and Compress run entirely in your browser. If you add your own API key, the key stays in Chrome's storage on your computer, and only the prompts you choose to polish are sent, straight from your browser to the provider you picked. There is no server of mine in between, and nothing is collected.

This is the first version
Version 1.0 covers the prompts I see people struggle with most. I'll keep improving the templates and adding sites. If something would make your prompts better, tell me on LinkedIn: linkedin.com/in/innabinpaudel

Made by Nabin Paudel. More free tools: https://paudelnabin.com.np/apps
```

**Category:** Education (or Tools, to pitch it to everyone rather than students first)

**Language:** English

**Additional fields:** Homepage URL `https://paudelnabin.com.np/apps/prompt-polish`; Support URL
`https://www.linkedin.com/in/innabinpaudel/`.

## Package

Upload `dist/prompt-polish-<version>-chrome.zip` from `npm run zip`. Don't zip `dist/chrome-mv3` with Finder's
Compress: the store needs `manifest.json` at the root of the zip, and Finder puts it inside a `chrome-mv3/`
folder and adds `__MACOSX/` files. Each new upload needs a higher `version` in `package.json`.

## Images

All in `store/`, from `npm run store-images` (24-bit PNGs at the store's exact sizes):

| File                              | Dashboard field                      |
| --------------------------------- | ------------------------------------ |
| `icon-128.png`                    | Store icon (128×128, 96px artwork)   |
| `screenshot-1-polish.png` … `screenshot-5-private.png` | Screenshots, in this order (1280×800) |
| `promo-small-440x280.png`         | Small promo tile (optional, but listings without one are shown after those with one) |
| `promo-marquee-1400x560.png`      | Marquee promo tile (optional; needed to be featured) |

## Privacy tab

**Privacy policy URL:** https://paudelnabin.com.np/apps/privacy-policy#prompt-polish (the popup links here
too; the section must be live before you submit)

**Single purpose:** Improve prompts on AI chat sites: restructure short prompts and trim filler from long
ones, in the site's own prompt box.

| Permission                         | Justification                                                                                                                                                                                                  |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Host permissions (the five sites)  | Shows the Polish / Compress button above the prompt box on chatgpt.com, claude.ai, gemini.google.com, www.perplexity.ai and chat.deepseek.com, and replaces the prompt text when the user clicks it. It runs on no other site. |
| `storage`                          | Saves the user's settings (which sites to run on, the polish engine, their own API key if they add one) and their savings stats, on their computer.                                                               |
| Optional hosts (the three APIs)    | Requested only when the user saves their own API key for that provider, so the extension can send the prompts they choose to polish to that provider. Removed when they remove the key.                           |

**Remote code:** No. All code ships in the package; the optional API calls return text, not code.

**Data usage:** With the default local engine nothing leaves the browser. With an API key added, the prompt
text the user chooses to polish goes to the provider they picked, using their key. To be safe, tick
**Website content** (the prompt text) and **Authentication information** (the user's API key, sent only to
its own provider) and note that both go only to the user-chosen AI provider, at the user's request. Certify the
three statements (not sold, not used for unrelated purposes, not used for creditworthiness).

Hosts on the five AI sites mean a slower, in-depth review than the other extensions get; allow a week or two.
