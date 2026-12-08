---
name: Atelier 0sc4r
description: Simple, lightweight, and imaginative products — a night discography of CDs.
colors:
  ink: "#0b0b0c"
  ink-2: "#141416"
  paper: "#ecebe6"
  mute: "#8d8c88"
  mute-on-paper: "#5d5c58"
  accent: "#f655e3"
  accent-deep: "#150813"
  line: "rgb(236 235 230 / 0.14)"
  line-2: "rgb(236 235 230 / 0.25)"
  line-strong: "rgb(236 235 230 / 0.6)"
typography:
  display:
    fontFamily: "Bitcount Single, DotGothic16, monospace"
    fontSize: "clamp(40px, 4.2vw, 60px)"
    fontWeight: 400
    lineHeight: 1
  heading:
    fontFamily: "Bitcount Single, DotGothic16, monospace"
    fontSize: "clamp(38px, 4vw, 52px)"
    fontWeight: 400
    lineHeight: 1
  title:
    fontFamily: "Bitcount Single, DotGothic16, monospace"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 1.1
  small:
    fontFamily: "DotGothic16, Zen Kaku Gothic New, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.14em"
  body-ja:
    fontFamily: "Zen Kaku Gothic New, Hiragino Sans, Yu Gothic, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.9
rounded:
  band: "6px"
  card: "22px"
  pill: "9999px"
spacing:
  gutter: "clamp(20px, 7vw, 120px)"
  section-y: "36px"
  header: "84px"
  ticker: "40px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 22px"
  button-primary-hover:
    backgroundColor: "{colors.paper}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "44px"
  button-ghost:
    backgroundColor: "rgb(11 11 12 / 0.5)"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    height: "42px"
  menu-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
  band-title:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.band}"
  band-tagline:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    rounded: "{rounded.band}"
  chip:
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "5px 12px"
  ticker:
    backgroundColor: "{colors.accent-deep}"
    textColor: "{colors.accent}"
    height: "{spacing.ticker}"
---

# Atelier 0sc4r — DESIGN

## Overview

A night discography. Every work is a CD: a see-through jewel case with a printed sleeve (logo, big number, title, barcode) over a disc whose label is the product image, half hidden on purpose. The site is the frame, the works are the content (PRODUCT.md: 作品が主役、サイトは額縁).

Mood: monochrome ink and paper with exactly one accent, fuchsia. Thin lines, dots, small plus marks, dot-matrix type. Nothing glossy, no gradients as decoration, no cyber clichés. Motion is quiet and periodic, never cinematic.

## Colors

- **Ink** `#0b0b0c` is the ground everywhere. **Paper** `#ecebe6` is the only light surface (title bands, menu cards, secondary button).
- **One accent at a time, in three editions.** The accent is a single colour per visit, picked at random on the first page view and kept for the session; visitors can switch it from the menu (EDITION) or the edition name at the bottom right of the first view. Editions live in `src/data/editions.ts`: **Fuchsia** `#f655e3` (main; echoes the magenta of the avatar icon; 6.9:1 on ink), **Lime** `#c6f432` (15.4:1) and **Orange** `#ff7a1f` (7.5:1). The idea is a colourway, like the shop's colour variations of a product. The accent marks primary actions (BOOTH), the tagline band, numbers/codes, the LIVE marks, and the ticker. Never use it for large fields except the BOOTH link area, and keep it on ink: none of the editions holds up as text on paper.
- **Mute** `#8d8c88` for labels and secondary text (≥ 4.5:1 on ink). On paper surfaces (menu cards) use **mute-on-paper** `#5d5c58`.
- Small text sizes in use: 11–17px for DotGothic16 labels and rows; titles 17–26px; Bitcount headings scale with `clamp()`.
- Lines are paper at low alpha: `line` (0.14) between sections, `line-2` (0.25) for boxes, `line-strong` (0.6) for list tops and the CD edges.

## Typography

- **Bitcount Single** (dot-matrix): every heading, title, button label and the big CD number. Always weight 400 — bolder weights crush the dots. Font metrics are overridden (`ascent-override: 90%; descent-override: 30%`) so capitals sit in the vertical centre of buttons and bands.
- **DotGothic16**: all small text — labels, meta, the ticker, the tagline and the lead.
- **Zen Kaku Gothic New**: Japanese body text and news titles (`lang="ja"`).
- Keep lowercase as written (`Atelier 0sc4r`, `Strix Edge`); no `text-transform` on names.
- English is the main language; Japanese only where it carries content (news, About).

## Layout

- First view (TOP): the CD tower in the centre, a white-line "NOW SHOWING" frame around the current CD; title bands, tagline and lead bottom-left; current work info right (hidden below 1100px); links bottom-right; fixed LED ticker at the very bottom. Below 900px the text gathers at the bottom over a fade and the CD sits higher.
- Below the first view: sections separated by full-width hairlines, tight vertical rhythm (36px top / 44px bottom), wide side gutters. Background is a sparse grid of plus marks every 160px (rkmusic-like). Section heads: Bitcount heading + `[ 01 / 03 ] · NAME` label.
- Lists are "track lists": numbered rows divided by hairlines, with side padding.
- Large link areas instead of long lists on TOP (Works, YouTube, BOOTH).

## Elevation & Depth

Flat. Depth comes only from the 3D CDs (perspective tilt toward the cursor, disc sliding out of the case) and from soft drop shadows inside the WebGL scene. UI elements have no shadows.

## Shapes

- **Bands** (white title, fuchsia tagline): 6px radius on all four corners, every band the same rule; multi-line bands hug each line (`box-decoration-break: clone`).
- **Buttons and chips**: fully round (`9999px`).
- **Menu cards**: 22px radius, stacked.
- **Boxes and frames**: square corners with small `+` marks at the corners; the CD frame uses L-shaped corner brackets.
- Icons: the dot arrow (`Arrow.astro`, rotated for → ↗ ↑ ↓ ←). No emoji or glyph arrows.

## Components

- **CD tower** (`CdTower.astro`): latest 4 works, WebGL (`three`, only the needed parts). Holds ~3.6s, then eases up ~1.1s to the next; the current CD is fixed in the frame. Drag anywhere in the first view (mouse vertical, touch horizontal) and it snaps to the nearest CD. Cursor shows `VIEW` over the current CD. Stops off-screen, DPR ≤ 1.5, still under reduced motion.
- **Dot field** (`DotField.astro`): first view only; dots wave slowly on their own and brighten around the cursor and the frame.
- **Menu**: `MENU` button with a fixed width, label rolls vertically to `CLOSE`, four dots become five in an ×. Cards rise from 88px below with a 3.5° tilt, 0.5s, staggered 0.08s. Nav items roll their text on hover.
- **Loader**: once per session; boot log (`> init renderer … ok`) and a huge progress number.
- **Page transition**: black dots grow in a dithered grid to cover the screen, then shrink on the next page.
- **Cursor**: ring + square dot, grows on links. Mouse only.
- **Ticker**: fixed, fuchsia on deep plum, content repeated so the loop never shows a gap.
- **Manual** (`/manual/[slug]/`): product manuals, a Read surface. Japanese and English panes in one page, chosen before paint (`?lang=` → last choice → browser language) and switched with a pill toggle. Sticky index on the left (track-list rows, current section in accent); below 900px it becomes a bar fixed above the ticker that shows the current section and opens the list upward. The page title (h1, <title>) is always the English title in Bitcount. Blocks: text, specs table (sub-notes indented with an L-mark), FAQ (`details`, + turns to ×), links, updates. Japanese headings use Zen Kaku Gothic New 500 (Bitcount has no kana).
- **Footer**: "More on BOOTH." in huge Bitcount, then a sitemap in columns, then a bottom row (©, sample world, back to top).

## Do's and Don'ts

- Do keep one accent (fuchsia) and let the CDs carry the colour.
- Do use the plus-grid and hairlines to structure; keep vertical spacing tight.
- Do keep Bitcount at weight 400 and lowercase names as written.
- Don't add a giant logo watermark, cosmetic corporate softness, wireframe-looking layouts, or cheap cyber textures.
- Don't switch to horizontal scrolling for sections.
- Don't hijack the mouse wheel; only drag moves the CD tower.
- Don't put the moving dot background behind reading content (first view only).
