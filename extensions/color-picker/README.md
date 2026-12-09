# Handoff Color Picker: store listing

Text for the Chrome Web Store dashboard. Not included in the zip.

## Store listing tab

**Title** (from `manifest.json`): Handoff Color Picker

**Summary** (from `manifest.json`, 124 of 132 characters):
Pick any color on a web page with a zoomed loupe and copy it as HEX, RGB or HSL. Made for checking UI colors before handoff.

**Description:**

```
I'm a project manager, and before a design goes to development or a build goes to the client, I do a final review of the UI. A big part of that review is color: is this button the exact brand color or a near miss, does the hover state match the design file, did the gradient come out the way it was designed. I built Handoff Color Picker for those checks, because I needed something quick and precise that I could reach for many times a day.

Click the toolbar button (or press Alt+Shift+C, Option+Shift+C on a Mac) and move over the page. A zoomed loupe shows the pixels under your cursor, so you land on exactly the one you want. Click, and the color is copied as HEX. Open the popup to copy the same color as RGB or HSL, or to go back to any of your recent picks.

Main features
• Zoomed loupe with a pixel grid, accurate to a single screen pixel
• Arrow keys nudge the loupe one pixel at a time (hold Shift for ten), Esc cancels
• HEX copied on click; RGB and HSL one click away in the popup
• Your last 24 colors saved, so you can compare several elements in one pass
• Works on text, images, gradients, canvas and video, because it reads what is on screen
• A keyboard shortcut you can change, and a popup that follows your system's light or dark mode

Private by design
It runs on a tab only when you click the button or press the shortcut, and it never sends anything anywhere. Your color history stays in Chrome's storage on your computer.

This is the first version
Version 1.0 covers the checks I do most often in my own reviews. I'll keep adding to it and making it more useful in the coming releases. If something would make your UI reviews easier, tell me on LinkedIn: linkedin.com/in/innabinpaudel

Made by Nabin Paudel. More free tools: https://paudelnabin.com.np/apps
```

**Category:** Developer Tools

**Language:** English

**Additional fields:** Homepage URL `https://paudelnabin.com.np/apps/handoff-color-picker`; Support URL
`https://www.linkedin.com/in/innabinpaudel/` (the site's only public contact for now).

## Privacy tab

**Privacy policy URL:** https://paudelnabin.com.np/apps/privacy-policy (the page is `app/apps/privacy-policy/page.tsx`; it must be live before you submit)

**Single purpose:** Pick a color from the current web page and copy its color code.

| Permission  | Justification                                                                                                                                                                 |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `activeTab` | When the user clicks the toolbar button or presses the shortcut, the extension takes a screenshot of the visible part of that tab so the user can pick a color from it. |
| `scripting` | Shows the picker (the loupe and the color readout) on the current tab after the user starts picking.                                                                    |
| `storage`   | Saves the user's recent colors on their computer so they can copy them again from the popup.                                                                           |

**Remote code:** No. All code ships in the package.

**Data usage:** No user data is collected or transmitted. Tick none of the data types, and certify the three
statements (not sold, not used for unrelated purposes, not used for creditworthiness).

## Images

All in `../store/color-picker/`:

- Store icon (128×128): `store-icon-128.png`
- Screenshots (1280×800), in this order: `screenshot-1-pick.png`, `screenshot-2-copy.png`
- Small promo tile (440×280): `promo-small.png`
- Marquee promo tile (1400×560, optional): `promo-marquee.png`

Regenerate them with `python3 extensions/store/make-images.py`.
