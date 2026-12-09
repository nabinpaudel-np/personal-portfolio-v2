# Writing a case study

Each case study is one markdown file plus one image folder. The page layout comes from a small set of blocks you
place in the markdown, so every study looks like part of the same site.

| What | Where |
| --- | --- |
| Text | `content/case-studies/<slug>.md` — the file name is the URL: `/case-studies/<slug>` |
| Images | `public/case-studies/<slug>/` |
| Starting point | `content/case-studies/_template.md` (files starting with `_` are never published) |
| Full examples | `content/case-studies/egw-writings.md` (long-form, bento and phone rows), `content/case-studies/trainingpoint.md` (banner, photo beside text, browser frames) |
| Code | `components/case-study/` (blocks), `app/case-studies/[slug]/page.tsx` (page) |

## Steps

1. Copy `_template.md` to `content/case-studies/<slug>.md` and make the folder `public/case-studies/<slug>/`.
2. Fill in the frontmatter, then write the story section by section.
3. Drop images into the folder, named as the `src` values in the markdown. You can add them whenever you have them.
   Until a file exists, its tile shows a grey placeholder. In development the placeholder shows the expected file name,
   so open the page and work through the names it lists.
4. Check the page on desktop and phone width.

## Frontmatter

```yaml
---
title: "EGW Writings"                     # short name: lists, browser tab, "Next case study"
headline: "EGW Writings: modernizing a legacy reading platform *without losing what users loved.*"   # hero statement; *asterisks* = accent colour
summary: "A digital reading and devotional platform …"   # "Project overview" beside the headline; also the search/social description
client: "LNO"
industry: "Faith and publishing"          # also the tab on the /case-studies card
role: "Project Manager"                   # also the line under the card's title
platforms: "Mobile, web, TV and wearables"
year: "2025"                              # optional
status: ""                                # optional, e.g. "Live"
cover: "cover"                            # image in the folder: the card on /case-studies and social previews
coverPosition: "50% 85%"                  # optional: where the card crops the cover to 4:3 (default "top")
order: 1                                  # lower comes first in lists
tags: [Cross-platform, UX/UI]
---
```

The facts row under the hero shows Client, Industry, Role, Platforms, Scope and Year, skipping any left empty.
To choose the facts yourself, add a `facts:` list: it replaces that row, in the order you write it (four to a row on
desktop). Quote every value, dates especially, or YAML turns them into something else:

```yaml
facts:
  Client: "LNO"
  Role: "Project Manager"
  Beta release: "December 8, 2025"
  Production release: "January 7, 2027 (planned)"
```

`industry` is still worth setting: it's the tab on the study's card on `/case-studies`, and `role` is the line under
its title.
Older studies with `obstacle` and `resolution` and no `summary` still work and show those two side by side.

## Blocks

Blocks are written like HTML tags. Two rules make them work:

- **Props are always in quotes**: `cols="3"`, never `cols={3}`. Curly-brace values are stripped for safety.
- **Leave a blank line** after an opening tag and before a closing tag when there's markdown inside (paragraphs,
  lists, `###`). One-line children, like a `<Point>`'s sentence, can stay on the same line.

### Section — a chapter of the story

```mdx
<Section label="01 · Home and library" title="Every day starts with a thought.">

The home screen opens on a daily thought, then everything in progress.

### Solution

A `###` heading is a small grey label for the paragraph under it.

<Aside label="What we did">

- Shaped the product vision and roadmap
- Researched readers with personas and journey maps

</Aside>

</Section>
```

`label` is the small mono line above the headline; `title` is the headline. An `<Aside>` moves to a right-hand
column on large screens. It can hold a list, a paragraph or `<Stats>`.

### Gallery and Shot — images

```mdx
<Gallery layout="row" frame="phone" caption="A thought for the day, before anything else.">
<Shot src="home-today" label="Today" alt="Home screen with the daily thought" />
<Shot src="home-continue" label="Continue" alt="Books in progress" />
</Gallery>
```

| Gallery prop | Values |
| --- | --- |
| `layout` | `bento` — the hero mosaic: 3 columns × 2 rows, filled **column by column**. A `tall` Shot takes a whole column. On phones it becomes 2 columns.<br>`row` — a strip of screens, numbered automatically (01, 02 …). Five phones fit across on desktop; more, or wider screens, scroll sideways.<br>`grid` (default) — an even grid. |
| `cols` | `grid` only: `"1"`–`"4"`. Defaults to the number of images, up to 3. |
| `frame` | Frame for every Shot inside (a Shot can set its own). |
| `caption` | A line under the whole gallery. |

| Shot prop | Meaning |
| --- | --- |
| `src` | File name in the folder. Extension optional: `home-today` finds `.png`, `.jpg`, `.jpeg`, `.webp`, `.avif`, `.gif` or `.svg`. |
| `alt` | What the image shows, for screen readers. Always set it. |
| `label` | Short name under the image ("Today"). |
| `caption` | A sentence under the label. |
| `frame` | `photo` (default) — fills the tile, cropped.<br>`phone` — a phone-shaped screen on a dark panel.<br>`screen` — a 16:10 desktop / tablet / TV screenshot on a dark panel.<br>`browser` — a website in a browser window (toolbar, then a 16:10 view from the top of the page).<br>`plain` — framed by a hairline, **never cropped**. Use it for charts, diagrams, journey maps, research boards. |
| `tall` | In a bento, span both rows. |
| `wide` | In a grid, span two columns. |
| `aspect` | Override the tile shape, e.g. `aspect="16/9"`. For a photo shown whole, use its own size: `aspect="522/801"`. |

A `<Shot>` outside a Gallery is a full-width figure. A plain markdown image, `![Alt text](diagram.png)`, also loads
from the folder, full width at its natural shape (no cropping): its size is read from the file at build time
(`components/ui/ContentImage.tsx`), so use PNG, JPEG, WebP or GIF — AVIF and SVG show whole in a 16:9 frame instead.

**Bento order.** Tiles fill column 1 top-to-bottom, then column 2, then column 3. The EGW hero is photo + note
(column 1), a tall phone (column 2), desktop + watch (column 3).

**Not every study needs the same images.** The bento suits a set of product screens. With fewer images, or other
shapes, pick what fits: one wide `<Shot>` as the opener, a portrait photo in a Section's `<Aside>` (it sits in the
right-hand column), or websites in `browser` frames. `content/case-studies/trainingpoint.md` does all three.

### Note — a text tile for the bento

```mdx
<Note tag="5 platforms" meta="Phone to TV">

One library to read, listen, search and reflect.

</Note>
```

### Points and Point — numbered columns

```mdx
<Points cols="3">
<Point title="Read">Clean pages, six themes and type you control.</Point>
<Point label="TV" title="From the couch.">Featured books, built for a remote and a room.</Point>
</Points>
```

Numbers are added for you (`01`, or `01 — TV` with a label). Use Points for features, pillars and process steps.
`cols` defaults to the number of points, up to 4; use `"5"` for a five-step process.

### Quote — the line to remember

```mdx
<Quote by="The product challenge">

Readers didn't need another e-reader. They needed *a companion for a life of faith.*

</Quote>
```

`*Emphasis*` in a quote takes the accent colour. A plain markdown `>` blockquote looks the same, without the attribution.

### Stats and Stat — the numbers

```mdx
<Stats label="In numbers">
<Stat value="50k+" label="students">Across 55 countries.</Stat>
<Stat value="2015" label="founded" />
</Stats>
```

Values are set in JetBrains Mono, in the accent colour. Full width, the number, label and line sit in three columns. Inside an `<Aside>` or
on a phone, the label sits beside the number and the line goes underneath.

## Images

Put every image for a study in `public/case-studies/<slug>/`. Lowercase, hyphenated names grouped by section read best
in the folder: `hero-…`, `home-…`, `search-…`, `desktop-…`, `research-…`, `chart-…`.

| Kind | Frame | Export |
| --- | --- | --- |
| Phone screen | `phone` | PNG, 1179 × 2556 (iPhone at 3×), status bar included |
| Desktop / tablet / TV screen | `screen` | PNG or WebP, 2880 × 1800 (16:10 at 2×); other ratios crop from the top |
| Website | `browser` | JPG or PNG, 2880 × 1800 (16:10 at 2×); a taller full-page capture shows only its top |
| Photo, device mockup | `photo` | JPG or WebP, about 2000 px on the long edge |
| Chart, diagram, map | `plain` | SVG, or PNG at 2×, with labels big enough to read at half size. A transparent or dark background blends into the page; a white one shows as a white card |
| Animated walkthrough | any | GIF works (it's served as-is, so keep it small); a short video is better but not supported yet |

Keep each file under about 1 MB; photos and screenshots are resized and converted for each screen automatically.
New images show on the next page refresh in development, and in production after the next build.

## Story order that works

1. **Hero** — headline, overview, facts (frontmatter) and a bento of the best images.
2. **The challenge** — the problem in one headline sentence, two short paragraphs, and "What we did" in the aside.
3. **The idea** — three or four Points that name the approach.
4. **A Quote** — the insight that shaped the work.
5. **Chapters** — one per feature area: a Section, a row of screens, then three Points on what the screens do.
6. **Beyond / details** — other platforms, small touches, settings.
7. **How it was delivered** — research artefacts in a `plain` grid, then the process as Points.
8. **Numbers** — Stats.

"Next case study" and "All case studies" are added at the end automatically.

## Writing

- **Headline:** *product* + what it is + *for whom* or *the promise*, under 25 words. Put the 2–5 words that carry
  the idea in `*asterisks*`. Once per page.
- **Section titles:** one sentence, under 10 words, that states the benefit ("Ask a question. Find the source.").
- **Labels:** a few words. Number the feature chapters: `01 · Home and library`.
- **Paragraphs:** two or three sentences each, two paragraphs per section at most. Let the images carry the rest.
- **Points:** a 2–5 word title and one line. Same grammatical shape across a row.
- **Captions:** one line saying what the reader is looking at.
- Write "we" for team work and "I" for your own calls. Say what you decided, not just what was made.

## Markdown gotchas

These files are MDX, which is stricter than plain markdown:

- No HTML comments. Use `{/* like this */}`.
- A literal `<` or `{` in text breaks the page. Write `&lt;` or `\{`, or rephrase ("under 5", not "<5").
- Tags are case-sensitive: `<Shot>`, not `<shot>`.
- Every tag closes: `<Shot … />`, or `<Note>` … `</Note>`.
- If the page shows an error after an edit, the message names the line; it's almost always one of the above.
