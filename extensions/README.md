# Chrome extensions

Three small Chrome extensions, built to the site's look (same colors, fonts and dark/light behavior):

| Folder               | What it does                                                                 | Shortcut      |
| -------------------- | ---------------------------------------------------------------------------- | ------------- |
| `color-picker/`      | Pick any color on a page with a zoomed loupe; copy it as HEX, RGB or HSL.     | `Alt+Shift+C` |
| `character-counter/` | Hover over any element to count its characters, words, sentences and more. | `Alt+Shift+K` |
| `prompt-polish/`     | On AI chat sites, polish rough prompts into structured ones and trim filler.  | `Alt+P`, `Alt+C` |

The color picker and character counter are Manifest V3, plain JavaScript (no build step) and need no host
permissions: they only run on a tab when you click the toolbar button, press the shortcut or use the right-click
menu (`activeTab`). Nothing is sent anywhere. Each folder's `README.md` has its Chrome Web Store listing text and
permission notes.

**Prompt Polish** is different: it's built with WXT (TypeScript, React, Tailwind), runs on five AI chat sites
and has its own build, tests and test harness. Everything about it, including its store listing, is in
`prompt-polish/README.md`; the steps below are for the other two.

## Try one locally

1. Open `chrome://extensions` and turn on **Developer mode** (top right).
2. Click **Load unpacked** and choose `extensions/color-picker` (or `extensions/character-counter`).
3. Pin it from the puzzle-piece menu, open any normal website and click its icon.

After editing a file, press the reload arrow on the extension's card, then reload the page you test on.
Chrome keeps extensions off `chrome://` pages and the Web Store, so test on a regular site.

**Things to check before publishing:**

- Handoff Color Picker: pick from text, a photo and a gradient; arrow keys nudge the loupe; Esc cancels; the popup
  shows the color as HEX/RGB/HSL and the recent list; on `chrome://extensions` the popup shows its
  "Chrome doesn't let extensions read this page" message.
- Character Counter: hover counts elements, click pins, ↑/↓ walk to parent/child, links don't open while it's on,
  Esc unpins then exits; right-click selected text → **Count characters and words**; the popup counts a selection.
- Both: the keyboard shortcuts (change them at `chrome://extensions/shortcuts` if another extension took them),
  and the popup in light and dark mode.

## Files

```
<extension>/
├── manifest.json      # name, version, permissions, shortcut
├── background.js      # service worker: shortcut and right-click menu
├── start.js           # injects the on-page script into the current tab (shared by popup and background)
├── picker.js          # Handoff Color Picker: the loupe overlay (closed shadow DOM, so page CSS can't touch it)
├── inspector.js       # Character Counter: the hover/pin overlay
├── stats.js           # Character Counter: the counting (Intl.Segmenter), shared by popup and page
├── popup.html/css/js  # toolbar popup
├── fonts/             # Inter, Plus Jakarta Sans, JetBrains Mono (popup only)
└── icons/             # 16/32/48/128 px, drawn by make-icons.py
```

Icons are drawn in code: `python3 extensions/make-icons.py` (needs Pillow) rewrites every `icons/` folder.

## Publish to the Chrome Web Store

1. **Bump the version** in `manifest.json` (every upload needs a higher version than the last one).
2. **Zip the folder** so `manifest.json` sits at the root of the zip (the zips are git-ignored):

   ```bash
   cd extensions/color-picker && zip -r ../color-picker.zip . -x "README.md" "*.DS_Store" && cd -
   ```

   ```bash
   cd extensions/character-counter && zip -r ../character-counter.zip . -x "README.md" "*.DS_Store" && cd -
   ```

3. **Developer account:** register once at the
   [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole) (one-time US$5 fee).
4. **New item → upload the zip**, then fill in the listing from the extension's `README.md`: description,
   category, single purpose, a justification for each permission, "No" to remote code, the data-use
   certification (no user data is collected) and the privacy policy URL, `/apps/privacy-policy` on the site.
   Deploy the site first so that page is live, and update it (and its date) whenever an extension starts
   handling data differently.
5. **Images:** upload the store icon, the screenshots (1280×800), the 440×280 small promo tile and the
   optional 1400×560 marquee tile from `store/<extension>/` (Handoff Color Picker's are ready; see "Store images" below).
6. **Submit for review.** Small extensions with no host permissions usually clear review in a few days.

## Store images

`python3 extensions/store/make-images.py` renders the Handoff Color Picker's store images into `store/color-picker/`
with headless Google Chrome (macOS path) and Pillow:

- `store-icon-128.png`: a copy of `icons/icon-128.png` (96px artwork with 16px clear space, as the store asks)
- `screenshot-1-pick.png`: the real loupe (`picker.js`) running on a made-up demo page
- `screenshot-2-copy.png`: the real popup (`popup.html`) with sample colors
- `promo-small.png`: the 440×280 small promo tile
- `promo-marquee.png`: the 1400×560 marquee tile, shown if the store features the extension

It also writes the images for the extension's page on the site to `public/extensions/color-picker/`
(`site-pick.png`, `site-popup.png`, `icon-128.png`).

The pages behind them are in `store/src/` (`demo-page.html`, the two `frame-*.html` layouts, `promo.html`,
`marquee.html`), so changing the popup or picker and re-running keeps the images true to the extension.
`stub.js` stands in for the `chrome.*` APIs and never ships.

## Link them on the site

Each extension has an entry in `EXTENSIONS` (`lib/site.ts`). It shows in the **Chrome extensions** section on
`/apps` once it has a `page` on the site or a Web Store link in `storeUrl`; with neither it stays hidden, so
there's never a dead link.

- **Handoff Color Picker** has its own page, `/apps/handoff-color-picker` (`app/apps/handoff-color-picker/page.tsx`),
  which is also its `homepage_url`. It's live on the Chrome Web Store, so its `storeUrl` makes the page show an
  **Add to Chrome** button (without one, the page says "Coming soon to the Chrome Web Store"). Its images come
  from `make-images.py` (see "Store images").
- **Prompt Polish & Token Saver** works the same way: `/apps/prompt-polish`, live on the store, with its
  `storeUrl` set.
- **Character Counter** has no page yet, so it stays off the site.
