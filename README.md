# Personal Portfolio v2

Personal portfolio site for **Nabin Paudel** — Technical Project Manager, builder, entrepreneur, and educator working across technology, business, and execution.

**Live:** [https://paudelnabin.com.np](https://paudelnabin.com.np)
**Repo:** `github.com/nabinpaudel-np/personal-portfolio-v2`

---

## Stack

| Layer        | Tool                                                |
| ------------ | --------------------------------------------------- |
| Framework    | [Next.js 16](https://nextjs.org) (App Router, RSC, Turbopack) |
| Language     | TypeScript                                          |
| Styling      | [Tailwind CSS 4](https://tailwindcss.com) (CSS-first config) |
| Design system| [Untitled UI React](https://www.untitledui.com/react) on [React Aria](https://react-spectrum.adobe.com/react-aria/) — see [`docs/design-system.md`](docs/design-system.md) |
| Content      | Markdown via [`next-mdx-remote` (RSC)](https://github.com/hashicorp/next-mdx-remote), rendered in Untitled `prose` |
| Frontmatter  | [`gray-matter`](https://github.com/jonschlinkert/gray-matter) |
| Markdown     | `remark-gfm`, `rehype-slug`, `rehype-autolink-headings` |
| Fonts        | Plus Jakarta Sans (headings, brand), Inter (body, UI, mockups), JetBrains Mono (IDs, dates, metrics) — self-hosted via `@fontsource` |
| Icons        | [`@untitledui/icons`](https://www.untitledui.com/icons) |

---

## Getting Started

```bash
# Install
npm install

# Dev (default port 3000, falls back to 3001/3002 if busy)
npm run dev

# Production build
npm run build

# Production server
npm start

# Lint
npm run lint
```

Open [http://localhost:3000](http://localhost:3000).

---

## Scripts

| Command         | Purpose                                       |
| --------------- | --------------------------------------------- |
| `npm run dev`   | Start Next.js dev server with HMR             |
| `npm run build` | Production build (all routes prerendered)     |
| `npm start`     | Run the production server (after `build`)     |
| `npm run lint`  | Next.js / ESLint checks                       |

---

## Project Structure

```
personal-portfolio-v2/
├── app/                          # Next.js App Router routes
│   ├── layout.tsx                # Root layout: fonts, RouteProvider, Header, Footer
│   ├── page.tsx                  # Home — composes 7 home/* sections
│   ├── about/page.tsx            # /about — editorial bio, ventures, teaching, timeline
│   ├── sitemap.ts                # /sitemap.xml generator
│   ├── robots.ts                 # /robots.txt (allows all, points to the sitemap)
│   ├── work/page.tsx             # /work — experience, case studies, teaching
│   ├── blogs/                    # /blogs index (category filter) + /blogs/[slug]
│   └── case-studies/             # /case-studies index + /case-studies/[slug]
│
├── styles/
│   ├── theme.css                 # Untitled UI tokens (vendor — don't edit)
│   ├── brand.css                 # Our overrides: palette + light/dark colour roles, fonts, radius
│   ├── typography.css            # Untitled `prose` styles for Markdown
│   └── globals.css               # Tailwind entry + plugins + a few site utilities
│
├── components/
│   ├── base/                     # Untitled UI kit (Button, Badge, Input, Select, …) — owned code
│   ├── foundations/              # Untitled UI foundation bits (dot icon, …)
│   ├── layout/                   # Container, Header (client), Footer
│   ├── ui/SectionHeader.tsx      # Eyebrow → headline → description → actions
│   ├── ui/FolderCard.tsx         # Project folder card (homepage Selected work, /case-studies)
│   ├── home/                     # Hero (+HeroVideo, Numbers), WhatIDo (+FolderStack), BookNote,
│   │                             # SelectedWork, SkillsRibbon, CareerTimeline, FinalCTA
│   ├── work/                     # /work sections
│   ├── blog/                     # /blogs sections and cards
│   ├── case-study/               # Case study blocks: Section, Gallery/Shot, Points, Quote, Stats
│   └── mdx/index.tsx             # MDX component map (links, tables)
│
├── providers/route-provider.tsx  # React Aria RouterProvider → Next router
├── utils/cx.ts                   # tailwind-merge wrapper used by Untitled components
├── hooks/                        # Hooks used by Untitled components
├── content/                      # Markdown content (posts, case studies)
├── lib/
│   ├── content.ts                # fs + gray-matter loaders for posts + case studies
│   └── site.ts                   # Site constants, nav links, channels, free tools, extensions
├── docs/design-system.md         # Design rules (colors, type, components, don'ts)
├── docs/case-studies.md          # How to write a case study (blocks, images, story order)
├── public/                       # hero-bg.jpeg (hero photo), NabinPaudel.jpg, optional hero.mp4/webm, case-studies/<slug>/ images
│   └── apps/                     # Standalone HTML tools from the old site, served as-is (see Routing → Old-site apps)
├── extensions/                   # Chrome extensions: Handoff Color Picker, Character Counter (see extensions/README.md)
├── next.config.mjs               # Next config + .html legacy redirects
└── postcss.config.mjs            # @tailwindcss/postcss
```

Add more Untitled UI components with `npx untitledui@latest add <component> -y`.

---

## Routing

| Path                          | File                                 | Notes                          |
| ----------------------------- | ------------------------------------ | ------------------------------ |
| `/`                           | `app/page.tsx`                       | Composes 7 home sections (6 in v1) |
| `/about`                      | `app/about/page.tsx`                 | Editorial bio + timeline       |
| `/work`                       | `app/work/page.tsx`                  | Experience + 4 case studies (3 in v1) |
| `/blogs`                      | `app/blogs/page.tsx`                 | Index, category filter, grid   |
| `/blogs/[slug]`               | `app/blogs/[slug]/page.tsx`          | MDX post detail                |
| `/case-studies`               | `app/case-studies/page.tsx`          | Index, folder cards 2 per row (off in v1) |
| `/case-studies/[slug]`        | `app/case-studies/[slug]/page.tsx`   | MDX case study detail (off in v1) |
| `/sitemap.xml`                | `app/sitemap.ts`                     | Generated from content + routes; leaves out pages switched off in `FEATURES` |
| `/robots.txt`                 | `app/robots.ts`                      | Allows all, points to the sitemap |
| `/apps`                       | `app/apps/page.tsx`                  | Index of the free tools         |
| `/apps/handoff-color-picker`  | `app/apps/handoff-color-picker/page.tsx` | The Chrome extension's page  |
| `/apps/privacy-policy`        | `app/apps/privacy-policy/page.tsx`   | Privacy policy for the tools    |
| `/apps/...`                   | `public/apps/`                       | Plain HTML tools, no Next page  |

### Legacy redirects (`next.config.mjs`)

To preserve SEO from the previous live site, these redirect permanently (308). The old site's real pages were
`index.html`, `blogs.html`, the posts under `blogs/` and the tools in `apps/`; any other URL there served the homepage.

| Old URL                                         | New URL                                    |
| ----------------------------------------------- | ------------------------------------------ |
| `/index.html`                                   | `/`                                        |
| `/blogs.html`                                   | `/blogs`                                   |
| `/blogs/what-is-raci-matrix.html`               | `/blogs/raci-matrix`                       |
| `/blogs/top-5-it-training-centers-in-kathmandu.html` | `/blogs/top-it-training-centers-kathmandu` |
| `/blogs/assignments/...`                        | `/blogs` (old coursework, not carried over) |
| `/blogs/:slug.html`                             | `/blogs/:slug`                             |
| `/case-studies/:slug.html`                      | `/case-studies/:slug`                      |

Posts whose slug changed are listed in `RENAMED_POSTS` at the top of `next.config.mjs`. If you rename a post, add
its old slug there.

### Old-site apps (`public/apps/`)

The small tools from the previous site (QR code generator, character counter, calculator) are plain HTML/CSS/JS,
served at their old URLs, untouched by Next: `public/apps/qrcode-generator/getqrcode.html` →
`/apps/qrcode-generator/getqrcode.html`. Every `.html` file in the folder is added to the sitemap automatically.

They wear the site's theme through `public/apps/_shared/`: `apps.css` (the colour roles, type scale, corners and
1280px grid from `styles/brand.css`, plus the header, footer, panels, fields and buttons), `apps.js` (the light/dark
switch, sharing the site's saved choice, and the footer year) and the self-hosted fonts. If a site token changes,
change it in `apps.css` too. To add a tool, copy one of the existing pages for the `<head>`, header and footer, put
the tool in `.panel`s inside `.tool` (12 columns from `lg`: `span-4/5/7/8`), add it to `MINI_APPS` in `lib/site.ts`
(the `/apps` index and the site footer's "Free tools" column; give it an icon in `app/apps/page.tsx`) and to every tool page's footer list, and keep its own CSS next to it.

### Chrome extensions (`extensions/`)

Three Manifest V3 extensions in the site's look: **Handoff Color Picker**, **Prompt Polish & Token Saver** (a WXT
project with its own build) and **Character Counter** (hover any element to count it). They aren't part of the Next
build. `extensions/README.md` covers loading them unpacked, zipping and publishing; each extension's own
`README.md` has its store listing text. Once one is live, put its Chrome Web Store URL in `storeUrl` in
`EXTENSIONS` (`lib/site.ts`): its page's "Coming soon" becomes an "Add to Chrome" button. Handoff Color Picker
(`/apps/handoff-color-picker`) and Prompt Polish (`/apps/prompt-polish`) are live.

---

## Content authoring

### Blog posts (`content/posts/*.md`)

Filename = slug. Frontmatter schema (`PostMeta` in `lib/content.ts`):

```yaml
---
slug: my-post-slug              # optional, derived from filename if omitted
title: "My Post Title"
headline: "My *Post* Title"      # optional — the title card's version; *asterisks* = accent italic
category: Project Management     # free-form label, shown as "(Project Management)" on the title card
date: "2026-09-12"               # ISO date
readTime: "9 min"
excerpt: "One-line summary shown on cards, meta tags, and as the post's lead paragraph."
tags:                            # rendered as a dot-separated list
  - Agile
  - PM
  - Process
coverImage: ""                   # optional URL
featured: true                   # optional — marks as flagship
---
```

Body is standard markdown. Supports GFM tables, fenced code blocks, headings, lists, blockquotes, links, and inline HTML. Rendered inside Untitled UI's `prose` styles (`styles/typography.css`).

### Case studies (`content/case-studies/*.md`)

One markdown file per study plus an image folder, `public/case-studies/<slug>/`. The body is built from layout
blocks (`<Section>`, `<Gallery>`, `<Shot>`, `<Points>`, `<Quote>`, `<Stats>` …). Start from
`content/case-studies/_template.md`; the full guide — frontmatter, every block, image sizes, story order and
writing rules — is [`docs/case-studies.md`](docs/case-studies.md). `content/case-studies/egw-writings.md` is a
complete example.

```yaml
---
title: "EGW Writings"
headline: "EGW Writings: modernizing a legacy reading platform *without losing what users loved.*"   # *asterisks* = accent colour
summary: "Project overview paragraph."
client: "LNO"
industry: "Faith and publishing"
role: "Project Manager"
platforms: "Mobile, web, TV and wearables"
cover: "cover"
order: 1
facts:                       # optional — replaces the facts row under the hero, in this order
  Beta release: "December 8, 2025"
---
```

---

## Design System

Editorial poster style on Untitled UI React, obsidian / slate with an aqua accent, dark by default with a light mode. The full rules — semantic color classes,
type scale, radius, layout patterns, and the "AI-slop" patterns we deliberately avoid — live in
[`docs/design-system.md`](docs/design-system.md).

Quick reference:

- **Colour:** dark by default; the sun/moon button in the header switches to light and remembers the choice
  (`components/layout/ThemeToggle.tsx`, `lib/theme.ts`). Aqua `#78C2C4` is the accent (`styles/brand.css`). Components use
  semantic classes (`bg-primary`, `bg-secondary`, `text-tertiary`, `bg-accent text-on-accent`, `text-accent`…), never hex
  or raw scale colours — that's what lets both themes work. Aqua surfaces always carry dark text.
- **Type:** eight type tokens (`text-hero`, `text-h2`, `text-h3`, `text-h4`, `text-body-lg`, `text-body`, `text-ui`, `text-meta`) in `styles/brand.css`, each setting size, line height, tracking and weight; no raw sizes in components. Plus Jakarta Sans for headings, Inter for body and UI, JetBrains Mono for IDs, dates and captions. Full table and rules: `docs/design-system.md` → Typography.
- **Shape:** 4px buttons/inputs, 8px photos, no cards or pills — sections are ruled with hairlines.
- **Icons:** `@untitledui/icons` (`<ArrowRight className="size-5" aria-hidden />`).

### Hero photo and video

The home hero is a full-height photo panel: `public/hero-bg.jpeg` (any of jpg/jpeg/png/webp/avif named `hero-bg` works; the
portrait shows if none). To play a video instead, drop `public/hero.mp4` (H.264, ~1080p, 8–15 s seamless loop, ≤ 4 MB,
no audio track) and optionally `public/hero.webm`; it plays muted on loop (paused for reduced-motion users). Both are
detected at build time.

### Life photos (About → "Off the clock")

Drop photos in `public/life/`, named after the `file` entries in `components/about/LifeGallery.tsx`
(`cycling`, `remote-work`, `rajasthan`, `singapore`, `annapurna-base-camp`, `motorbiking`, `thailand`, `banglore`),
as jpg/png/webp/avif, in any case (`.JPG` is fine). For motion, prefer a short silent `.mp4` (H.264, ≤ 4 MB) over a GIF — it's a fraction of the
size and pauses for reduced-motion users; GIFs also work. Add, remove or reorder entries in that file; the grid
layout adapts. Landscape shots suit the wide tiles (2nd, 10th…).

---

## Configuration

### Release switches (v1)

v1 goes live without case studies and without the Find Me University and Education sections on `/work`.
They're switched off, not deleted: `FEATURES` in `lib/site.ts` turns each back on for v2.

| Switch             | While `false`                                                                                       |
| ------------------ | --------------------------------------------------------------------------------------------------- |
| `caseStudies`      | `/case-studies` and every study redirect to `/work` (307); gone from the nav, sitemap, homepage "Selected work" and the `/work` CTA |
| `findMeUniversity` | Its `/work` section and index entry, and its row in the ventures on `/about`                         |
| `workEducation`    | The "Formal education" section on `/work` (`/about` keeps its own)                                   |

### Site URL

`app/sitemap.ts` reads `process.env.NEXT_PUBLIC_SITE_URL` with a fallback of `https://paudelnabin.com.np`. Set this in `.env.local` for staging or alternate domains.

### Image hosts

`next.config.mjs` whitelists `lh3.googleusercontent.com` for `next/image` (Google user content used in case study covers). Add other hosts under `images.remotePatterns` as needed.

---

## Conventions

- Page chrome (sticky Header, Footer) is set once in `app/layout.tsx`. Route pages never repeat it.
- Sections use `<Container>` (`max-w-container` = 1280px) and `py-16 md:py-24` rhythm.
- Section intros use `components/ui/SectionHeader.tsx` (mono caption, no pills); actions use the Untitled `Button`.
- Use Untitled semantic classes (`bg-primary`, `text-tertiary`, `ring-secondary`, …) rather than raw palette values, so both themes work.
- In server components pass Button icons as elements (`iconTrailing={<ArrowRight data-icon />}`); functions can't cross the client boundary.
- Interactive bits (header menu, forms, filter state) are client components — pages stay server-rendered.

---

## Roadmap

- [ ] Newsletter form backend integration (currently client-only stub)
- [ ] A real contact channel (public email, or a form with a backend). "Let's talk" buttons go to LinkedIn for now (`CONTACT_HREF` in `lib/site.ts`)
- [ ] Bring back `/services` when it's needed. It's off for now (redirects to `/work`); the page, its sections and the contact form are in git history
- [ ] v2: turn case studies, Find Me University and the `/work` Education section back on (`FEATURES` in `lib/site.ts`)
- [ ] Search across posts + case studies
- [ ] Add remaining case study `.md` files (Sip Society, Find Me University)
- [ ] RSS feed at `/feed.xml`
- [ ] Hero background video (`public/hero.mp4`)
- [ ] Real URLs for GitHub / YouTube / email in `lib/site.ts` (hidden until set)

---

## License

Source code: MIT. Content (blog posts, case studies): © Nabin Paudel.
