# Character Counter: store listing

Text for the Chrome Web Store dashboard. Not included in the zip.

**Name:** Character Counter

**Short description** (from `manifest.json`, 121 of 132 characters):
Hover over any part of a web page to count its characters, words, sentences and reading time. Works on selected text too.

**Category:** Tools

**Detailed description:**

```
Count the text in any part of a web page. Turn it on, hover over a paragraph, a heading, a text box or a whole article, and a small card shows its characters, characters without spaces, words, sentences, paragraphs and reading time.

• Hover to count any element; click to pin the card
• Arrow up and down move to the surrounding or the inner element
• Copy the counts, or the text itself, in one click
• Right-click selected text and choose "Count characters and words"
• Text boxes are counted by what's typed in them
• Counts the way people read: an emoji, an accented letter or a Devanagari conjunct is one character. Works with Nepali, Hindi, Chinese, Japanese and more
• Alt+Shift+K turns it on and off; Esc exits

Handy for writing, SEO and social posts: check a page title against Google's ~60-character limit, a meta description, a tweet, or how long an article takes to read.

Private by design: it runs on a tab only when you ask it to, and the text never leaves your computer.

Made by Nabin Paudel. Prefer to paste text? https://paudelnabin.com.np/apps/character-counter/counter.html
```

## Privacy tab

**Privacy policy URL:** https://paudelnabin.com.np/apps/privacy-policy (the page is `app/apps/privacy-policy/page.tsx`; it must be live before you submit)

**Single purpose:** Count the characters, words and sentences of text on the current web page.

| Permission     | Justification                                                                                                                                             |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `activeTab`    | Runs the counter on the current tab only when the user clicks the toolbar button, presses the shortcut or uses the right-click menu.                |
| `scripting`    | Shows the counter on the current tab and reads the text of the element the user points at, or of the text they selected, to count it.               |
| `contextMenus` | Adds "Count characters and words" to the right-click menu for selected text and text boxes.                                                          |

**Remote code:** No. All code ships in the package.

**Data usage:** No user data is collected or transmitted. The page text is counted on the user's computer and
never stored or sent. Tick none of the data types, and certify the three statements.

## Images

- Store icon: `icons/icon-128.png`
- Screenshots (1280×800): the hover card over an article; a pinned card with Copy buttons; the popup counting a selection.
- Small promo tile (440×280): the icon on the site's dark background with "Character Counter" in Plus Jakarta Sans.
