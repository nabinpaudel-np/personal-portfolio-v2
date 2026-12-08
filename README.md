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
| Fonts        | Archivo Variable (everything, incl. wide `font-poster` display), JetBrains Mono Variable (captions) — self-hosted via `@fontsource-variable` |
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
│   ├── work/page.tsx             # /work — experience, case studies, teaching
│   ├── services/page.tsx         # /services — engagement models, process, contact form
│   ├── blogs/                    # /blogs index (category filter) + /blogs/[slug]
│   └── case-studies/             # /case-studies index + /case-studies/[slug]
│
├── styles/
│   ├── theme.css                 # Untitled UI tokens (vendor — don't edit)
│   ├── brand.css                 # Our overrides: orange brand scale, fonts, tight radius scale
│   ├── typography.css            # Untitled `prose` styles for Markdown
│   └── globals.css               # Tailwind entry + plugins + a few site utilities
│
├── components/
│   ├── base/                     # Untitled UI kit (Button, Badge, Input, Select, …) — owned code
│   ├── foundations/              # Untitled UI foundation bits (dot icon, …)
│   ├── layout/                   # Container, Header (client), Footer
│   ├── ui/SectionHeader.tsx      # Eyebrow → headline → description → actions
│   ├── home/                     # Hero (+HeroVideo), Intro, Statement, Capabilities,
│   │                             # Engagements, SelectedWork, CareerTimeline, FinalCTA
│   ├── work/                     # /work sections
│   ├── services/                 # /services sections (ContactForm is a client component)
│   ├── blog/                     # /blogs sections and cards
│   └── mdx/index.tsx             # MDX component map (links, tables)
│
├── providers/route-provider.tsx  # React Aria RouterProvider → Next router
├── utils/cx.ts                   # tailwind-merge wrapper used by Untitled components
├── hooks/                        # Hooks used by Untitled components
├── content/                      # Markdown content (posts, case studies)
├── lib/
│   ├── content.ts                # fs + gray-matter loaders for posts + case studies
│   └── site.ts                   # Site constants, nav links, channels
├── docs/design-system.md         # Design rules (colors, type, components, don'ts)
├── public/                       # NabinPaudel.jpg, robots.txt, optional hero.mp4/webm
├── next.config.mjs               # Next config + .html legacy redirects
└── postcss.config.mjs            # @tailwindcss/postcss
```

Add more Untitled UI components with `npx untitledui@latest add <component> -y`.

---

## Routing

| Path                          | File                                 | Notes                          |
| ----------------------------- | ------------------------------------ | ------------------------------ |
| `/`                           | `app/page.tsx`                       | Composes 7 home sections       |
| `/about`                      | `app/about/page.tsx`                 | Editorial bio + timeline       |
| `/work`                       | `app/work/page.tsx`                  | Experience + 4 case studies    |
| `/services`                   | `app/services/page.tsx`              | Engagement models + contact    |
| `/blogs`                      | `app/blogs/page.tsx`                 | Index, category filter, grid   |
| `/blogs/[slug]`               | `app/blogs/[slug]/page.tsx`          | MDX post detail                |
| `/case-studies`               | `app/case-studies/page.tsx`          | Index                          |
| `/case-studies/[slug]`        | `app/case-studies/[slug]/page.tsx`   | MDX case study detail          |
| `/sitemap.xml`                | `app/sitemap.ts`                     | Generated from content + routes |

### Legacy redirects (`next.config.mjs`)

To preserve SEO from the previous live site, these redirect permanently (308):

| Old URL                              | New URL                  |
| ------------------------------------ | ------------------------ |
| `/blogs.html`                        | `/blogs`                 |
| `/blogs/:slug.html`                  | `/blogs/:slug`           |
| `/case-studies/:slug.html`           | `/case-studies/:slug`    |

---

## Content authoring

### Blog posts (`content/posts/*.md`)

Filename = slug. Frontmatter schema (`PostMeta` in `lib/content.ts`):

```yaml
---
slug: my-post-slug              # optional, derived from filename if omitted
title: "My Post Title"
category: Project Management     # free-form label
date: "2026-09-12"               # ISO date
readTime: "9 min"
excerpt: "One-line summary shown on cards and meta tags."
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

Frontmatter schema (`CaseStudyMeta`):

```yaml
---
slug: webpoint-solutions
title: "Webpoint Solutions — US SaaS Migration"
client: "Webpoint Solutions"
role: "Technical Project Manager"
scope: "End-to-end delivery"
status: "Completed"
year: "2024"
coverImage: ""
tags: [PM, SaaS, Migration]
obstacle: "What blocked delivery"
resolution: "What we did about it"
---
```

---

## Design System

Editorial poster style on Untitled UI React, black / white / orange. The full rules — semantic color classes,
type scale, radius, layout patterns, and the "AI-slop" patterns we deliberately avoid — live in
[`docs/design-system.md`](docs/design-system.md).

Quick reference:

- **Brand:** `#FF6B35` = `brand-500` (`styles/brand.css`). Primary buttons are black; orange is the accent.
  Orange surfaces always carry near-black text (white on `#FF6B35` fails WCAG).
- **Type:** Archivo Variable; `font-poster` (900 weight, 125% width) for short poster statements and big numbers; JetBrains Mono for captions.
- **Shape:** 4px buttons/inputs, 8px photos, no cards or pills — sections are ruled with hairlines.
- **Icons:** `@untitledui/icons` (`<ArrowRight className="size-5" aria-hidden />`).

### Hero video

Drop `public/hero.mp4` (H.264, ~1080p, 8–15 s seamless loop, ≤ 4 MB, no audio track) and optionally
`public/hero.webm`. The home hero detects them at build time and plays them muted on loop (paused for
reduced-motion users) in the portrait frame. Until a file exists, the portrait is shown.

---

## Configuration

### Site URL

`app/sitemap.ts` reads `process.env.NEXT_PUBLIC_SITE_URL` with a fallback of `https://paudelnabin.com.np`. Set this in `.env.local` for staging or alternate domains.

### Image hosts

`next.config.mjs` whitelists `lh3.googleusercontent.com` for `next/image` (Google user content used in case study covers). Add other hosts under `images.remotePatterns` as needed.

---

## Conventions

- Page chrome (sticky Header, Footer) is set once in `app/layout.tsx`. Route pages never repeat it.
- Sections use `<Container>` (`max-w-container` = 1280px) and `py-16 md:py-24` rhythm.
- Section intros use `components/ui/SectionHeader.tsx` (mono caption, no pills); actions use the Untitled `Button`.
- Use Untitled semantic classes (`bg-primary`, `text-tertiary`, `ring-secondary`, …) rather than raw palette values on light surfaces.
- In server components pass Button icons as elements (`iconTrailing={<ArrowRight data-icon />}`); functions can't cross the client boundary.
- Interactive bits (header menu, forms, filter state) are client components — pages stay server-rendered.

---

## Roadmap

- [ ] Newsletter form backend integration (currently client-only stub)
- [ ] Contact form backend integration (currently client-only stub)
- [ ] Search across posts + case studies
- [ ] Add remaining case study `.md` files (Trainingpoint, Sip Society, Find Me University)
- [ ] RSS feed at `/feed.xml`
- [ ] Hero background video (`public/hero.mp4`)
- [ ] Real URLs for GitHub / YouTube / email in `lib/site.ts` (hidden until set)

---

## License

Source code: MIT. Content (blog posts, case studies): © Nabin Paudel.
