---
name: Raj Karan Singh — Ink Blue & White Pixel Portfolio
description: Crisp cold cotton-white paper portfolio stamped with royal Prussian ink-blue typography, Bayer ordered-dither pixel canopies, and cyanotype architecture blueprints.
colors:
  paper-canvas: "#fafcff"
  paper-surface: "#ffffff"
  ink-wash: "#f2f6ff"
  ink-inset: "#e4edff"
  ink-primary: "#0a2463"
  ink-secondary: "#284387"
  ink-muted: "#3d589c"
  ink-accent: "#1649c4"
  ink-border: "#c7d6fa"
  ink-scroll: "#a9c2fb"
  ink-shadow: "#dce6fe"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.025em"
  display-sm:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.025em"
  project-title:
    fontFamily: '"Instrument Serif", Georgia, Cambria, serif'
    fontSize: "1.875rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.015em"
  project-title-sm:
    fontFamily: '"Instrument Serif", Georgia, Cambria, serif'
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.015em"
  modal-title-sm:
    fontFamily: '"Instrument Serif", Georgia, Cambria, serif'
    fontSize: "1.625rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.015em"
  fact-lead:
    fontFamily: '"Instrument Serif", Georgia, Cambria, serif'
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0em"
  pixel-heading:
    fontFamily: "Silkscreen, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.05em"
  pixel-sublabel:
    fontFamily: "Silkscreen, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.05em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  body-sm:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  mono:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0em"
  caption:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "0em"
  micro:
    fontFamily: "Silkscreen, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.625rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0.05em"
rounded:
  none: "0px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.ink-primary}"
    textColor: "{colors.paper-surface}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "4px 12px"
  button-primary-hover:
    backgroundColor: "{colors.ink-accent}"
  button-secondary:
    backgroundColor: "{colors.ink-wash}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.none}"
    padding: "4px 10px"
  card-project:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.none}"
    padding: "16px"
---

# Design System: Ink Blue & White Pixel Portfolio

## Overview
**Creative North Star: "Fountain-Pen Risograph on Drafting Paper"**

The system treats the browser viewport like a single crisp cotton-paper print sheet (`780px` wide) centered over quiet margin paper, anchored at top and bottom by `5px` Bayer ordered-dither ink canopies in royal cobalt. Instead of dark glassmorphism or soft rounded SaaS cards, structure comes from razor-sharp pixel borders, stepped ink register marks at section seams, and cyanotype blue-on-white architectural schematics inside the inspection modal.

Every visual accent traces back to ink density rather than decorative gradients: hover and active states intensify border contrast, fill recessed tiles in periwinkle wash, or invert active filters cleanly into white-on-deep-Prussian ink. Color outside ink blue and white appears solely inside `/avatar.jpg` and the small colorized project logo tiles (`Harbor`, `BitFight`, `DropLink`), leaving their surrounding thumbnail plates unadorned paper wash.

**Key Characteristics:**
- Pure white paper ground (`#fafcff` outer canvas, `#ffffff` central rail) paired exclusively with Prussian and cobalt ink-blue typography, borders, and pixel graphics.
- Crisp `0px` rectangular pixel geometry paired with deterministic `4×4` Bayer dithering at top and bottom edges.
- Unified `1.4px`-stroke SVG marks inheriting current ink color across resting, hover, and inverted active filter states.

## Colors
Palette contrast derives strictly from royal ink concentrations on bright paper white so body, secondary, and label text all maintain AA/AAA readability without gray washes.

### Primary & Accent
- **Prussian Ink (`ink-primary`)** (`#0a2463`): Headings, pixel titles, primary CTA fills, active filter backgrounds, portrait border frame, and footer bottom bar.
- **Cobalt Ink (`ink-accent`)** (`#1649c4`): Bayer ordered-dither pixels, interactive focus rings, hover borders, top progress bar, rail crosshairs, and active pipeline dashed flow connectors.

### Ink Neutrals & Surfaces
- **Cotton Paper (`paper-canvas`)** (`#fafcff`): Outer browser backdrop behind the centered print column.
- **Pure Sheet (`paper-surface`)** (`#ffffff`): Central `780px` reading sheet, default project cards, and stack ledger surface.
- **Ink Wash (`ink-wash`)** (`#f2f6ff` / `#f4f7ff`): Logo thumbnail backgrounds, resting tech chips, secondary buttons, fun-fact card fill, and stage detail box.
- **Slate Ink Secondary (`ink-secondary`)** (`#284387`): Taglines, technical summaries, key decision lists, and footer copy.
- **Muted Ink (`ink-muted`)** (`#3d589c`): Stack row labels, keyboard interaction hints, and blueprint node sub-captions.
- **Ink Hairline (`ink-border`)** (`#c7d6fa`): Section dividers, centered rail vertical boundaries, modal frosted bars, and dotted blueprint matrix.

**The Single-Pigment Hierarchy Rule.** Secondary metadata and muted captions must use desaturated ink tints (`#284387`, `#3d589c`, `#c7d6fa`), never neutral gray hex codes (`#737373`, `#a3a3a3`).

## Typography
**Editorial Serif Italic / Clean Sans / Pixel Tag Fonts:** `Instrument Serif` (`italic`) styles project names (`Harbor`, `BitFight`, `DropLink`), the `ProjectModal` title, and the fact lead (`here's a fun tech fact`); `Geist` keeps the hero name (`Raj Karan Singh`), buttons, stack categories, and body prose razor-legible; `Silkscreen` handles compact bitmap section headers (`PROJECTS`, `STACK`), logo pills (`REDIS QUEUE`, `1V1 ARENA`, `P2P WEBRTC`), modal section markers, keyboard caps, and minimap tags; `Geist Mono` handles modal telemetry routes and footer email copy.

### Hierarchy
- **Hero Name** (`Geist`, `700`, `24px` mobile / `30px` desktop, line-height `1`, tracking `-0.025em`): Clean, bold technical identity next to the pixel portrait.
- **Project & Modal Titles** (`Instrument Serif`, `italic`, `400`, `28px` mobile / `30px` desktop on cards; `26px` mobile / `30px` desktop in modal, line-height `1`, tracking `-0.015em`): Editorial italic ink-blue emphasis without sacrificing clarity.
- **Fun Fact Lead** (`Instrument Serif`, `italic`, `400`, `20px`, line-height `1`): Soft editorial phrasing (`here's a fun tech fact`) paired cleanly beside crisp `Geist` fact prose.
- **Pixel Section Titles & Tags** (`Silkscreen`, `400–700`, `10px–14px`): Crisp bitmap structural markers tying UI headings and micro-badges directly to the pixel bands.
- **Body & Fact Prose** (`Geist`, `400`, `14px–16px`, line-height `1.6`, measure `max-w-[68ch]`): Effortless scanability across card descriptions, engineering decisions, and everyday tech facts.

## Layout
A single centered `max-w-[780px]` print sheet flanked by optional `sm:border-x` ink hairlines and outer margin pixel register marks (`lg:block`), dividing cleanly into four vertical bands plus utility footer: Hero (`pt-15 pb-10 sm:pt-[72px] sm:pb-11`), Projects (`pt-9 pb-10`), Stack ledger (`pt-9 pb-10`), Fun Tech Fact (`pt-9 pb-10`), and Footer (`pt-5 pb-14`).

**The Rail Seam Crosshair Rule.** Every major horizontal section border carries `9×9` crisp pixel `+` ink marks (`RailCrosshairs`) pinned at left/right seams on `sm+` viewports while staying hidden on single-column mobile (`<640px`).

## Elevation & Depth
Elevation uses crisp stepped pixel ink-wash relief (`#dce6fe`) and flat border weight transitions rather than blurred drop shadows, except for the translucent cyanotype modal overlay backdrop.

**Shadow Vocabulary:**
- **Card Pixel Relief** (`3px 3px 0 #dce6fe`, deepening to `3px 3px 0 #c2d4fd` on hover and `4px 4px 0 #bfd2fc` when matched by a filter): Anchors white project cards, stack ledger, portrait frame, and fact card cleanly off the white sheet.
- **Control Pixel Relief** (`2px 2px 0 #dce6fe`): Tactile 1px click depression (`btn-pixel:active` translates `1px, 1px`, collapsing shadow to `1px 1px 0 #c2d4fd`).
- **Modal Overlay Shadow** (`3px 3px 0 #96b4f9, 0 18px 48px rgba(6, 20, 54, 0.18)`): Separates the frosted white dialog cleanly above the blurred `#061538/55` scrim.

## Shapes
All cards, buttons, tech badges, portrait frames, modal plates, blueprint nodes, and scrollbar thumbs use crisp `0px` square pixel geometry with integer `shapeRendering="crispEdges"` SVG pixels (`PixelBand` `5px` Bayer matrix squares, `PixelCornerCluster` `3px` staircase).

## Components
- **Primary Button (`Live` / `Live Demo`):** Sharp `0px` pixel frame, `#0a2463` Prussian ink fill with `#ffffff` `Geist` text, `2px 2px 0 #b3c9fa` pixel relief, brightening to `#1649c4` on hover and compressing `1px` on pointer-down.
- **Secondary Button (`GitHub`, `Architecture`, Hero Links):** Crisp `1px solid #96b4f9` border on `#ffffff` or `#f4f7ff` wash with `#0a2463` text (`px-2.5 py-1` / `px-3 py-1`), filling to `#0a2463` + white text or `#eef4ff` on hover.
- **Tech Chip & Filter Toggle:** Compact pixel tile (`border-[#c7d6fa] bg-[#f4f7ff] text-[#0a2463]`) with unified `14px` monochrome vector SVGs (`text-current`); clicking toggles active `#0a2463` white-text inversion simultaneously across Projects and Stack, with `Silkscreen` hover tooltips (`#0a2463`).
- **Project Logo Thumbnail:** Unadorned `#f4f7ff` plate (`aspect-[16/10]`, `border-[#c7d6fa]`) displaying the colorized square glyph beside bold `#0a2463` wordmark and clean `Silkscreen` category tag—strictly free of background patterns, corner brackets, or extra marks.
- **Cyanotype Architecture Modal:** `#ffffff` `2px solid #0a2463` dialog with sticky `.modal-header-frosted` chrome, `16px` cyanotype dotted `#f4f7ff` diagram canvas (`ProjectBlueprint`), animated cobalt dashed packet traces (`.flow-trace-active`), keyboard arrow stage stepper (`waiting` / `processing` / `delayed` / `dead`), and automatic focus restoration on close.
- **Scroll Wayfinder (`ScrollMinimap`):** Left-margin vertical ink rail (`#d1dffe`) with `14` proximity-weighted pixel ticks sharpening to `2px` `#0a2463` on the current section, revealing `Silkscreen` labels on hover/focus.

## Do's and Don'ts
### Do:
- **Do** preserve pure `#ffffff` / `#f4f7ff` unadorned plates behind the colorized `Harbor`, `BitFight`, and `DropLink` logo badges.
- **Do** tint all secondary ink, borders, shadows, and scrollbars strictly from `#0a2463` / `#1649c4` ink hues and periwinkle paper washes.
- **Do** keep Bayer ordered-dither `PixelBand` geometry locked with `shapeRendering="crispEdges"` and `slice` aspect ratios so `5px` pixels stay square across desktop and mobile.
- **Do** disable entrance/flow animations and backdrop transparency gracefully inside `prefers-reduced-motion` and `prefers-reduced-transparency` queries.

### Don't:
- **Don't** add date tags, eyebrow kickers, numbered `01/02/03` prefixes, background noise/grids behind project logos, or widgets on the right half of the Hero.
- **Don't** introduce generic neutral grays or off-hue neon colors into borders, chips, or blueprint strokes.
- **Don't** use blurred drop shadows or pill border-radii (`rounded-full`) on UI controls or cards.
