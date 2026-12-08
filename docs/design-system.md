# Design system

Editorial poster style on Untitled UI React (v8, Tailwind CSS v4 + React Aria).
White pages, heavy type, hairline rules, natural photos, orange used sparingly. Black / white / orange.

## Files

| File | Role |
| --- | --- |
| `styles/theme.css` | Untitled UI tokens — **do not edit** (keeps `npx untitledui upgrade` working) |
| `styles/brand.css` | Our overrides: orange brand scale, Archivo / JetBrains Mono fonts, tight radius scale |
| `styles/globals.css` | Tailwind entry, Untitled plugins, site utilities `tracking-display` and `font-poster` |
| `styles/typography.css` | Untitled prose styles (`prose` class) for Markdown content |
| `components/base/*` | Untitled UI components (Button, Input, Textarea, Select, Checkbox…) — owned code, customise sparingly |
| `components/ui/SectionHeader.tsx` | Mono caption → bold headline → description → actions |
| `components/layout/Container.tsx` | `max-w-container` (1280px), `px-4 md:px-8` |
| `lib/profile.ts` | Capabilities and milestones shared by the homepage and About page |

## Color

Use Untitled **semantic** classes on light surfaces:

| Purpose | Class |
| --- | --- |
| Page background | `bg-primary` (white) |
| Headline / strong text | `text-primary` |
| Secondary text | `text-secondary` |
| Body text | `text-tertiary` |
| Meta / numbering / captions | `text-quaternary` |
| Rule that opens a list or section | `border-t border-primary` |
| Rules between rows / columns | `border-secondary` |
| Orange text on white | `text-brand-secondary` (brand-700, 5.2:1) |
| Orange icon on white | `text-fg-brand-primary` |

Emphasis surfaces — **one per section, max**:

- **Orange**: `bg-brand-500 text-neutral-950`. **Never white text on brand-500** (2.8:1, fails WCAG).
  A primary (black) button on orange needs `hover:bg-neutral-800 hover:text-white hover:*:data-icon:text-white`
  because its default hover turns orange.
- **Black**: `bg-neutral-950 text-white`; body `text-neutral-300/400`; big numbers `text-brand-500`; rules `border-white/15`.

Small orange accents that are fine anywhere: a `size-2 bg-brand-500` square bullet, an underline
`decoration-brand-500`, the `.` in the wordmark, an inline highlight `bg-brand-500 text-neutral-950`.

## Typography

**Archivo Variable** (weight 100–900, width 62–125%) for everything; **JetBrains Mono** only for captions.

| Role | Classes |
| --- | --- |
| Hero H1 | two lines: `font-light` + `font-poster` (weight contrast carries the message) |
| Page H1 | `SectionHeader as="h1"` → `font-bold tracking-display text-[44px] sm:text-[64px] xl:text-[80px]` |
| Section H2 (short) | `text-display-lg font-bold tracking-display md:text-[80px] md:leading-[0.95]` with intro copy in a 7/5 grid |
| Section H2 (long) | `SectionHeader` → `text-display-md md:text-display-xl font-bold tracking-display` |
| Poster statement / big number | `font-poster` (900, 125% width, -0.03em) — short, uppercase, few per page |
| Row title | `text-2xl font-semibold tracking-display` (big rows: `text-display-sm/lg font-bold`) |
| Lead paragraph | `text-lg md:text-xl text-tertiary` |
| Body | `text-md text-tertiary` |
| Caption / eyebrow / index | `font-mono text-xs text-quaternary` (sentence case, e.g. `01 — Enterprise software delivery`) |

Poster text that should run edge to edge is sized from its measured em width:
`text-[calc((100vw-2rem)/<em>)] md:text-[calc((100vw-4rem)/<em>)] xl:text-[<1216/em>px]`.

## Shape, spacing, layout

- Radius (tight scale in `brand.css`): buttons, inputs, toggles `rounded-lg` (4px); photos `rounded-3xl` (8px).
  Nothing else is rounded — no cards, no pills.
- Layout is ruled, not boxed: lists open with `border-t border-primary`, rows split with `border-b border-secondary`,
  columns with `border-l border-secondary`, numbered with mono `01`.
- Section rhythm: `py-16 md:py-24`. Heading → content: `mt-12 md:mt-16`. The footer has no top margin, so a page
  ends with bottom padding or a full-bleed band (`components/home/FinalCTA.tsx`).
- No shadows.

## Components

- **Buttons** — `@/components/base/buttons/button`. `primary` (black, hovers orange), `secondary` (white outline),
  `link-gray`, plus `brand` (orange + black text), `white`, `secondary-inverse` for dark backgrounds. Links: pass `href`.
  In **server components** pass icons as elements: `iconTrailing={<ArrowRight data-icon />}`.
- **Eyebrow** — `SectionHeader eyebrow="…"` renders a mono caption. No badges.
- **Tags** — plain text: `{tags.join(" · ")}` in `text-sm text-quaternary`.
- **Filters / tabs** — text links; active = `underline decoration-brand-500 decoration-2 underline-offset-[6px]` + `aria-current`.
- **Index row** — whole-row link (`after:absolute after:inset-0` on the title link), title gets an orange underline and
  the arrow nudges up-right on hover. See `components/home/SelectedWork.tsx`.
- **Poster grid** — hairline cells with corner dots, one black and one orange tile. See `components/home/WhatIDo.tsx`.
- **Icons** — `@untitledui/icons` only, `aria-hidden` when decorative.
- **Forms** — Untitled `Input`, `TextArea`, `Select`, `Checkbox` from `components/base`.

## Don'ts

- SaaS template tells: pill badges, rounded cards with shadows, gradient glows, icon chips, bento for its own sake.
- Duotone / tinted / grayscale photos — photos stay natural colour.
- Fake system labels (`SYS_LOC`, `METRIC_01`, `FIG. 01`…), uppercase letter-spaced micro-labels.
- More than one orange or black emphasis per section; white text on orange.
- Scroll-jacking / JS scroll listeners for decoration.

## Hero video

Drop `public/hero.mp4` (H.264, ~1080p, 8–15 s loop, ≤ 4 MB, no audio) and optionally `public/hero.webm`.
`components/home/Hero.tsx` detects them at build time and plays them in the photo frame; until then the portrait shows.
