# Design system

Editorial poster style on Untitled UI React (v8, Tailwind CSS v4 + React Aria).
Dark pages by default (with a light mode), heavy type, hairline rules, natural photos, aqua used sparingly. Obsidian / slate / aqua.

## Files

| File | Role |
| --- | --- |
| `styles/theme.css` | Untitled UI tokens — **do not edit** (keeps `npx untitledui upgrade` working) |
| `styles/brand.css` | Our overrides: palette (obsidian neutrals, aqua brand), light/dark colour roles, Plus Jakarta Sans / Inter / JetBrains Mono fonts, tight radius scale |
| `lib/theme.ts`, `components/layout/ThemeToggle.tsx` | Light / dark switch: header button, saved choice, pre-paint script |
| `styles/globals.css` | Tailwind entry, Untitled plugins, site utilities `tracking-display` and `font-poster` |
| `styles/typography.css` | Untitled prose styles (`prose` class) for Markdown content |
| `components/base/*` | Untitled UI components (Button, Input, Textarea, Select, Checkbox…) — owned code, customise sparingly |
| `components/ui/SectionHeader.tsx` | Mono caption → bold headline → description → actions |
| `components/ui/FolderCard.tsx` | Project folder card (tab, title, cover, arrow) for Selected work and the case studies index |
| `components/layout/Container.tsx` | `max-w-container` (1280px), `px-4 md:px-8` |
| `lib/profile.ts` | Capabilities and milestones shared by the homepage and About page |

## Color

Dark by default, with a light mode. `<html class="dark-mode">` (`app/layout.tsx`) flips Untitled's semantic tokens; the
header's sun/moon button (`components/layout/ThemeToggle.tsx`) removes it for light, saves the choice in localStorage, and
a tiny inline script (`lib/theme.ts`) re-applies it before first paint. `styles/brand.css` remaps the scales so both modes
land on the palette. **No hard-coded colours in components** — no hex values and no raw
scale classes (`neutral-*`, `brand-*`, `white`, `black`). Use the semantic classes below; if a role is missing, add it
to `brand.css` rather than reaching for a scale. (Exceptions: the `theme-color` meta tag, which can't read CSS variables,
and the vendor components in `components/base`.)

| Role | Dark | Light | Class |
| --- | --- | --- | --- |
| Page (60%) | Obsidian Void `#0B0F17` | white | `bg-primary` |
| Surface (30%): cards, bands, panels, image placeholders | Midnight Slate `#151C28` | `#F8FAFC` | `bg-secondary` |
| Raised surface / track | `#263142` | `#F1F5F9` | `bg-tertiary` |
| Rule that opens a list or section | `#334155` | `#CBD5E1` | `border-t border-primary` |
| Hairlines between rows / columns, card borders | Steel Graphite `#263142` | `#E2E8F0` | `border-secondary` |
| Headlines, strong text | Cloud White `#F1F5F9` | `#151C28` | `text-primary` |
| Secondary text | `#CBD5E1` | `#334155` | `text-secondary` |
| Body, meta, dates, captions | Cool Silver `#94A3B8` | `#475569` / `#64748B` | `text-tertiary`, `text-quaternary` |
| Decorative, very quiet (placeholder numbers, unread text) | `#475569` | `#94A3B8` | `text-fg-quaternary` |
| Accent (10%) surfaces and marks: CTAs, bullets, rules | Aqua Splash `#78C2C4` | same | `bg-accent`, `border-accent` |
| Accent text and underlines: KPI numbers, accent words, active nav | `#78C2C4` | deep teal `#2F6B6D` | `text-accent`, `decoration-accent` |
| Accent hover | Electric Tide `#9AD6D8` | `#5AAAAC` | `hover:bg-accent-hover` |
| Text and icons on aqua | Obsidian `#0B0F17` | same | `text-on-accent` (**never white on aqua**) |
| Quiet aqua surface (carries `text-primary`) | deep teal `#2F6B6D` | pale aqua `#B8E3E4` | `bg-accent-muted` |

The roles `accent`, `text-accent`, `accent-hover`, `accent-muted` and `on-accent` are defined in `styles/brand.css` (light
values in `@theme`, dark ones in `.dark-mode`); the rest are Untitled's. Aqua text is deeper in light mode because
`#78C2C4` on white is only 2:1. When adding a role, give it both values. Inside a CSS custom property use the variable: `[--folder:var(--color-bg-secondary)]`.

Emphasis surfaces — **one per section, max**:

- **Aqua**: `bg-accent text-on-accent`; rules `border-on-accent/25`; a button on it is `color="dark"` (near-black, no border).
- **Surface band**: `bg-secondary` with the normal semantic text classes; big numbers `text-accent`.

Small aqua accents that are fine anywhere: a `size-2 bg-accent` square bullet, an underline `decoration-accent`, the
`.` in the wordmark, an inline highlight `bg-accent text-on-accent`.

## Typography

A modular type scale on an 8pt grid: every piece of text uses one of eight **type tokens** (roles), defined once in
`styles/brand.css` (`@theme`, `--text-*`). Each token sets size, line height, letter spacing and weight together, and
the larger ones are fluid (`clamp`), so there are no per-breakpoint size classes. Don't use raw sizes (`text-lg`,
`text-[44px]`, `text-display-*`) in site components.

| Token | Phone → desktop | Weight | Line height | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| `text-hero` | 36 → 60px | 700 | 1.1 | -0.03em | Home hero H1, page titles (`SectionHeader as="h1"`), post and case-study titles |
| `text-h2` | 28 → 40px | 700 | 1.2 | -0.02em | Section titles ("What I do", "Selected work"), pull quotes, key impact numbers |
| `text-h3` | 20 → 24px | 600 | 1.3 | -0.01em | Card and block titles, project titles, timeline steps |
| `text-h4` | 16 → 18px | 600 | 1.4 | 0 | Subheadings inside blocks and case-study subsections |
| `text-body-lg` | 16 → 18px | 400 | 1.6 | 0 | Hero subtitle, lead paragraphs, article body |
| `text-body` | 16px | 400 | 1.6 | 0 | Paragraphs and supporting copy |
| `text-ui` | 14 → 15px | 500 | 1.4 | 0 | Nav links, buttons, tabs, filters, inputs, pills |
| `text-meta` | 12px | 500 | 1.4 | +0.02em | Mono eyebrows, captions, dates, IDs, tags |

Three self-hosted families (`@fontsource`, loaded in `app/layout.tsx`), four weights in all:

- **Plus Jakarta Sans** 600/700 — headings and brand (`font-display`; every `h1`–`h6` gets it via `@layer base`, so add
  `font-display` when a heading token sits on a `span`, `p` or `dd`).
- **Inter** 400/500/600 — body, UI and product mockups.
- **JetBrains Mono** 400/500 — captions, IDs, dates (`font-mono text-meta`, 500) and code (400 blocks, 500 inline).

Rules:

1. **Tight headings, loose body.** The tokens already do it (1.1–1.3 and negative tracking up top, 1.6 for body), so
   don't add `leading-*` or `tracking-*` on top.
2. **Cap line length** at about 65 characters: `max-w-[65ch]` on paragraphs (articles cap at their column).
3. **Nothing below 12px** (`text-meta` is the floor).
4. **`tabular-nums` on every metric** — stats, counts, years — so figures line up.
5. Weights stay within 400/500/600/700. An explicit weight is only for deliberate contrast (the hero's two-tone H1:
   600 faded + 700 white) or emphasis inside body text (600).

Articles (`styles/typography.css`, `prose md:prose-lg`) use the same tokens: body `text-body` → `text-body-lg` from md,
and headings step down a role because the post title is the page H1 (h1 → H2, h2 → H3, h3/h4 → H4); captions are
meta.

**No exceptions.** Every visible piece of text uses a token, including the moments that used to be posters: the closing
banner and the intro loader's "LIVE." are `text-hero`, the footer wordmark and a blog post's author name are `text-h2`,
the skills ribbon is `text-h3`. `font-poster` (Jakarta 700, -0.03em) remains only as a helper inside token-sized text
(the second line of the two-tone hero H1s) and in the book-cover drawing, which scales with its frame in `cqw` (floored
at 12px).

## Shape, spacing, layout

- Radius (tight scale in `brand.css`): buttons, inputs, toggles `rounded-lg` (4px); photos `rounded-3xl` (8px).
  Nothing else is rounded — no cards, no pills.
- Layout is ruled, not boxed: lists open with `border-t border-primary`, rows split with `border-b border-secondary`,
  columns with `border-l border-secondary`, numbered with mono `01`.
- Section rhythm: `py-16 md:py-24`. Heading → content: `mt-12 md:mt-16`. The footer has no top margin, so a page
  ends with bottom padding or a full-bleed band (`components/home/FinalCTA.tsx`).
- No shadows.

## Components

- **Buttons** — `@/components/base/buttons/button`, text `text-ui`. **No borders by default**: a button is defined by
  its fill contrast, a soft `shadow-xs` and its hover state. Variants:
  - `primary` — aqua fill, dark text, hovers lighter. The main action. (`brand` is an alias.)
  - `dark` — near-black fill, white text, both themes. The button on an aqua band (FinalCTA, WorkBottomCTA).
  - `link-gray` / `tertiary` — text only; tertiary gets a fill on hover.

  A border is allowed only in three cases:
  1. **Beside a primary**: `secondary` is an outline (transparent, 1px `ring-primary`) so it separates from the solid
     primary without competing. Don't use it on its own.
  2. **Over a photo, video or coloured band where the edge would blur**: `secondary-inverse` (glass, `bg-white/10`,
     1px `white/25`) — e.g. the hero's "More about me".
  3. **High-contrast needs**: if a context needs a clearly drawn hit area for low vision, add a 1px ring there.

  Links: pass `href`; external links also `target="_blank" rel="noopener noreferrer"` and an `ArrowUpRight` icon.
  In **server components** pass icons as elements: `iconTrailing={<ArrowRight data-icon />}`.
- **Eyebrow** — `SectionHeader eyebrow="…"` renders a mono caption. No badges.
- **Tags** — plain text: `{tags.join(" · ")}` in `text-meta text-quaternary`.
- **Filters / tabs** — text links; active = `underline decoration-accent decoration-2 underline-offset-[6px]` + `aria-current`.
- **Header** — sticky; slides up out of the way while you scroll down and back as soon as you scroll up (always shown
  near the top, while the mobile menu is open, or when it holds keyboard focus). One passive, frame-throttled scroll
  listener in `components/layout/Header.tsx` — the one JS scroll listener on the site.
- **Theme toggle** — sun/moon icon button at the right of the header (`components/layout/ThemeToggle.tsx`); the choice
  persists. The new theme spreads from the point you pressed as a growing circle (view transition, 750 ms): the radius
  eases out on a sine so the page fills at an even pace, and the new colours fade up from a 35% tint over the first half,
  so dark → light brightens rather than flashes. Element transitions pause during the reveal. Instant for reduced motion
  or browsers without View Transitions.
- **Index row** — whole-row link (`after:absolute after:inset-0` on the title link), title gets an aqua underline and
  the arrow nudges up-right on hover. See `app/case-studies/page.tsx`.
- **Folder stack** — capabilities as file folders, quiet → aqua (`bg-secondary`, `bg-tertiary`, `accent-muted`, `accent`).
  Mouse: resting on a folder lifts and opens it; touch/keyboard: tap or Enter toggles. Folder tabs are the one rounded
  shape besides buttons and photos. Every folder motion shares one curve and duration (`--folder-ease`, `--folder-time`)
  so a folder closing while another opens stays smooth; the lift follows the open state, never `:hover`.
  See `components/home/FolderStack.tsx` and "Folder stack" in `styles/globals.css`.
- **Work cards** — projects as folder cards holding stacked sheets; cover image with a round notch for the arrow
  button. One component, `components/ui/FolderCard.tsx`, used by Selected work (EGW Writings, Webpoint, Trainingpoint,
  Sip Society: four across, two by two on tablets; covers `public/work/<slug>.jpg`, EGW's from its case-study folder)
  and the /case-studies index (two to a row, max 1024px wide; tab is the study's `industry`, cover is its `cover`
  image, cropped at `coverPosition`). Colour follows position, dark → aqua: four or more cards use the full "What I do"
  ramp (`bg-secondary`, `bg-tertiary`, `accent-muted`, `accent`), shorter lists skip `bg-tertiary`. Cards in a row
  share a height and the covers sit at the bottom, so they line up when a title wraps.
- **Doc story** — the About page's "longer version" in a word-processor window; words ink grey → dark on scroll with
  CSS scroll-driven animation (no JS). Ancestors must not use `overflow: hidden` (it freezes the timeline) — use
  `overflow-clip`. See `components/about/DocStory.tsx`.
- **Skills ribbon** — section break after Selected work: a slanted aqua marquee of PM keywords, each led by a matching
  Untitled icon (Jira → ticket, Go-live → rocket…), over a counter-tilted surface band. Decorative (`aria-hidden`), still for reduced motion. See `components/home/SkillsRibbon.tsx`.
- **Career timeline** — "How I got here" (homepage and /about) as a vertical timeline: the heading stays put on the
  left on large screens while the steps run down a rail on the right. The aqua fill grows down the rail on scroll and each
  square marker lights up as it's reached (CSS scroll-driven, `.timeline-*` in `styles/globals.css`; full and lit
  without support or with reduced motion). The rail fades out below "Today", whose marker pulses. Hover turns a marker
  into a diamond. Each step links to the related work; its label is `when` from `lib/profile.ts` if set, else its number.
  See `components/home/CareerTimeline.tsx`.
- **Life gallery** — "Off the clock" on /about: an editorial photo grid (a 4 + 8 row, then rows of three) with a title and
  a grey note under each photo. Media in `public/life/<file>` (photo, GIF, or a silent mp4/webm loop). Edit the list in
  `components/about/LifeGallery.tsx`.
- **Post title** — a blog post opens like a talk's title slide, straight on the page with no card or wordmark
  (`components/blog/ArticleHero.tsx`): `(Category)` and the headline, then the author photo (zoomed to head and
  shoulders) beside the name set huge on two lines, sized to the photo's height. Accent words come from the post's `headline` frontmatter
  (`*asterisks*`) and are set in Jakarta 700 italic + `text-accent` — the one place italics are used. Date, reading time
  and topics sit in a sticky left rail beside the body (`ArticleFacts`); the excerpt opens the body as the lead.
- **Images** — always `next/image`, never a raw `<img>`. Known frames use `fill` + `sizes` inside an aspect-ratio box;
  Markdown/MDX images go through `components/ui/ContentImage.tsx`, which reads the file's real width/height at build time.
  GIFs and SVGs pass `unoptimized`.
- **Icons** — `@untitledui/icons` only, `aria-hidden` when decorative.
- **Forms** — Untitled `Input`, `TextArea`, `Select`, `Checkbox` from `components/base`.

## Don'ts

- SaaS template tells: pill badges, rounded cards with shadows, gradient glows, icon chips, bento for its own sake.
- Duotone / tinted / grayscale photos — photos stay natural colour.
- Fake system labels (`SYS_LOC`, `METRIC_01`, `FIG. 01`…), uppercase letter-spaced micro-labels.
- More than one aqua emphasis per section; white text on aqua; hex or raw scale colours in components.
- Scroll-jacking / JS scroll listeners for decoration (the header's hide-on-scroll is functional, and the only one).

## Hero

A full-height photo panel (`rounded-3xl`, inset 8–16px from the page edges, just under the header). Headline, buttons
and the four numbers sit over its lower half in white, on a dark scrim from the bottom and the left; it stays dark in
light mode. From `lg` the text splits in two: the eyebrow and H1 on the left (7 of 12 columns), the paragraph and
buttons in a column on the right (5 columns, 4 from `xl`), bottoms aligned; below `lg` everything stacks. The eyebrow
is a frosted pill (`bg-black/35 backdrop-blur`), the secondary button is glass (`color="secondary-inverse"`, the one
bordered button: it sits on a photo beside a primary), and the numbers run along the bottom under a `white/25` rule —
small white `text-h3` figures, not the accent. On phones the photo keeps a fixed 440px at the top and fades out, so
the face stays clear of the text.

The photo is `public/hero.<jpg|png|webp|avif>` (the portrait if missing). A landscape shot with the subject left of
centre and calm space at the bottom works best; it's cropped from `object-position: 30% 30%`. Drop in
`public/hero.mp4` (H.264, ~1080p, 8–15 s loop, ≤ 4 MB, no audio) and optionally `public/hero.webm` to play a muted
loop instead. All detected at build time. See `components/home/Hero.tsx` and `components/home/Numbers.tsx`.
