---
name: Pixelhop
description: AI-native web studio. Flat comic print - thick ink lines, round corners, flat colour fields, no shadows.
colors:
  cream: '#F2E3C6'
  ink: '#141414'
  yellow: '#F3C24B'
  pink: '#EE8FAE'
  green: '#5BA897'
  blue: '#7C8FD6'
  orange: '#EB7A33'
typography:
  display-xl:
    fontFamily: 'Archivo, sans-serif'
    fontSize: 'clamp(48px, 9vw, 128px)'
    fontWeight: 900
    lineHeight: 0.8
    letterSpacing: '-0.04em'
    fontVariation: "'wdth' 125"
  display-l:
    fontFamily: 'Archivo, sans-serif'
    fontSize: 'clamp(48px, 7vw, 104px)'
    fontWeight: 900
    lineHeight: 0.85
    letterSpacing: '-0.035em'
    fontVariation: "'wdth' 125"
  display-m:
    fontFamily: 'Archivo, sans-serif'
    fontSize: 'clamp(40px, 6vw, 88px)'
    fontWeight: 900
    lineHeight: 0.88
    letterSpacing: '-0.03em'
    fontVariation: "'wdth' 125"
  display-s:
    fontFamily: 'Archivo, sans-serif'
    fontSize: 'clamp(40px, 5.2vw, 72px)'
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: '-0.035em'
    fontVariation: "'wdth' 125"
  title-l:
    fontFamily: 'Archivo, sans-serif'
    fontSize: 'clamp(34px, 3.4vw, 48px)'
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: '-0.02em'
    fontVariation: "'wdth' 125"
  title-m:
    fontFamily: 'Archivo, sans-serif'
    fontSize: 'clamp(24px, 2.4vw, 34px)'
    fontWeight: 900
    lineHeight: 1
    letterSpacing: '-0.01em'
    fontVariation: "'wdth' 125"
  title-s:
    fontFamily: 'Archivo, sans-serif'
    fontSize: 'clamp(22px, 2vw, 28px)'
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: '-0.02em'
    fontVariation: "'wdth' 125"
  body-xl:
    fontFamily: 'Archivo, sans-serif'
    fontSize: 'clamp(22px, 2.2vw, 30px)'
    fontWeight: 700
    lineHeight: 1.3
  body-l:
    fontFamily: 'Archivo, sans-serif'
    fontSize: 'clamp(18px, 1.5vw, 21px)'
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: 'Archivo, sans-serif'
    fontSize: '17px'
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: 'Archivo, sans-serif'
    fontSize: '15px'
    fontWeight: 600
    lineHeight: 1.45
  label-m:
    fontFamily: 'Archivo, sans-serif'
    fontSize: '15px'
    fontWeight: 800
    lineHeight: 1
  label-s:
    fontFamily: 'Archivo, sans-serif'
    fontSize: '14px'
    fontWeight: 700
    lineHeight: 1
  tag:
    fontFamily: 'Archivo, sans-serif'
    fontSize: '13px'
    fontWeight: 800
    lineHeight: 1.5
rounded:
  pill: '999px'
  panel: '28px'
  panel-inner: '25px'
  card: '18px'
  frame: '14px'
  round: '50%'
spacing:
  3xs: '4px'
  2xs: '8px'
  xs: '12px'
  s: '16px'
  m: '20px'
  l: '24px'
  xl: '32px'
  2xl: '40px'
  3xl: '56px'
  section: 'clamp(72px, 9vw, 128px)'
  head: 'clamp(32px, 4vw, 56px)'
  gutter: 'clamp(20px, 4vw, 56px)'
components:
  button-primary:
    backgroundColor: '{colors.yellow}'
    textColor: '{colors.ink}'
    typography: '{typography.label-m}'
    rounded: '{rounded.pill}'
    padding: '14px 24px'
  button-outline:
    backgroundColor: 'transparent'
    textColor: '{colors.ink}'
    typography: '{typography.label-m}'
    rounded: '{rounded.pill}'
    padding: '14px 24px'
  button-ink:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.cream}'
    typography: '{typography.label-m}'
    rounded: '{rounded.pill}'
    padding: '14px 24px'
  button-ink-on-yellow:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.yellow}'
    typography: '{typography.label-m}'
    rounded: '{rounded.pill}'
    padding: '14px 24px'
  button-small:
    backgroundColor: 'transparent'
    textColor: '{colors.ink}'
    typography: '{typography.label-s}'
    rounded: '{rounded.pill}'
    padding: '10px 20px'
  button-go:
    backgroundColor: '{colors.cream}'
    textColor: '{colors.ink}'
    rounded: '{rounded.round}'
    size: '52px'
  tag:
    backgroundColor: '{colors.cream}'
    textColor: '{colors.ink}'
    typography: '{typography.tag}'
    rounded: '{rounded.pill}'
    padding: '4px 14px'
  highlight:
    backgroundColor: '{colors.pink}'
    textColor: '{colors.ink}'
    rounded: '{rounded.pill}'
    padding: '0.04em 0.3em 0.1em'
  nav-pill:
    backgroundColor: '{colors.cream}'
    textColor: '{colors.ink}'
    typography: '{typography.label-s}'
    rounded: '{rounded.pill}'
    padding: '6px 8px 6px 6px'
  service-tile:
    textColor: '{colors.ink}'
    typography: '{typography.title-s}'
    rounded: '{rounded.panel}'
    padding: 'clamp(24px, 2.6vw, 36px)'
  project-card:
    backgroundColor: '{colors.yellow}'
    textColor: '{colors.ink}'
    rounded: '{rounded.panel}'
    padding: 'clamp(28px, 3.4vw, 48px)'
  browser-frame:
    backgroundColor: '{colors.cream}'
    rounded: '{rounded.frame}'
  why-field:
    backgroundColor: '{colors.green}'
    textColor: '{colors.ink}'
    rounded: '{rounded.panel}'
    padding: '0 32px 8px'
  step-band:
    backgroundColor: 'transparent'
    textColor: '{colors.ink}'
    typography: '{typography.display-l}'
    padding: 'clamp(20px, 2.4vw, 32px) clamp(24px, 3.4vw, 48px)'
  quote-panel:
    backgroundColor: '{colors.yellow}'
    textColor: '{colors.ink}'
    typography: '{typography.body-xl}'
    rounded: '{rounded.panel}'
  cta-band:
    backgroundColor: '{colors.yellow}'
    textColor: '{colors.ink}'
    typography: '{typography.display-l}'
  footer:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.cream}'
    typography: '{typography.label-s}'
---

# Design System: Pixelhop

## Overview

**Creative North Star: "The Flat Comic Print"**

Pixelhop is flat comic print: thick ink lines, soft round corners, no shadows. Every surface sits on the same plane, like ink on paper. Depth comes from tilt and overlap, not light. A fixed grain layer over the whole page makes the cream read as paper.

Colour arrives as whole fields: a section, a tile, a band, a sticker. Each ink has a job, so the page never reads as a random rainbow. One family, Archivo, does everything: a stretched black display voice that shouts, and a plain text voice that talks.

Things move like a sticker being nudged. Hover gives small springy wobbles: pills tilt, tiles lean, rows nudge sideways. Stickers are slapped on at an angle, overlapping an edge.

**Key Characteristics:**

- One 3px ink stroke on everything: borders, dividers, icon strokes.
- Round, never sharp: pills for controls, 28px panels for blocks.
- Flat: no box shadows, no blur, no gradients.
- Cream paper, ink, and five flat inks used as whole fields.
- Archivo only: display at width 125% / weight 900 uppercase, text at width 100%.
- Springy hover motion, off under reduced motion.
- Content in a 1280px container.

## Colors

Cream paper and ink, plus five flat inks used as whole fields.

### Primary

- **Yellow** (`--color-yellow`): main action, CTA band, browser bars, logo dot, project card info block, quote panel.

### Secondary

- **Pink** (`--color-pink`): highlight pill, text selection, project stage, quote sticker.
- **Green** (`--color-green`): hero stage, why section field.
- **Blue** (`--color-blue`): starburst stickers, a service tile.

### Tertiary

- **Orange** (`--color-orange`): accent. The feature service tile. The rare one.

### Neutral

- **Cream** (`--color-cream`): the page. Page background, light text on ink, panels inside colour fields.
- **Ink** (`--color-ink`): text, strokes, icons, dark buttons, footer.

Rough share on a page: cream 52, ink 18, yellow 10, pink 7, green 6, blue 5, orange 3.

### Named Rules

**The Ink-On-Everything Rule.** Text is ink on every colour, cream only on ink. Never white, never grey. Ink passes AA on every field (cream 14.5, yellow 11.1, pink 8.0, orange 6.5, green 6.6, blue 5.9). Cream text fails on every ink field.

**The One Orange Rule.** Orange is the rare one: one field per page at most.

**The Whole-Field Rule.** Inks are used as complete fields (a section, a tile, a band, a sticker), each with its own job.

## Typography

**Display Font:** Archivo variable, width 125%, weight 900, uppercase (with sans-serif)
**Body Font:** Archivo variable, width 100%, weights 400 / 600 / 700 / 800 (with sans-serif)

**Character:** One family used two ways. Display is stretched wide and black, set with tight leading and negative tracking so stacked lines read as one block. Text is plain and sentence case.

### Hierarchy

Fluid sizes run from a 390px phone to the 1280px container.

- **Display XL** (900, 48→128px, 0.8, -0.04em): footer wordmark.
- **Display L** (900, 48→104px, 0.85, -0.035em): step bands, CTA heading.
- **Display M** (900, 40→88px, 0.88, -0.03em): section headings.
- **Display S** (900, 40→72px, 0.9, -0.035em): hero h1, project title, quote heading.
- **Title L** (900, 34→48px, 0.9, -0.02em): feature service tile.
- **Title M** (900, 24→34px, 1, -0.01em): why items, board headings.
- **Title S** (900, 22→28px, 0.95, -0.02em): service tiles.
- **Body XL** (700, 22→30px, 1.3): client quotes.
- **Body L** (400, 18→21px, 1.45): hero and CTA intro.
- **Body** (400 or 600, 17px, 1.5): default text, tile copy at 600.
- **Small** (600, 15px, 1.45): captions, quote credit, notes.
- **Label M** (800, 15px, 1, uppercase): large buttons.
- **Label S** (700-800, 14px, 1, uppercase): nav links, small buttons, footer.
- **Tag** (800, 13px, 1.5, uppercase): tags and stickers.

### Named Rules

**The Display Shouts Rule.** Display is for headings, tile names, stickers and the wordmark only. Always uppercase, always tight leading, never for a sentence of body copy.

**The Text Talks Rule.** Sentence case, plain words. Bold 700 for intros and short lines that sit beside a heading.

**The Short Measure Rule.** Body at 42 to 46 characters, tile copy at 34, side notes at 24 to 26. Headings and short lines balance.

## Layout

Content stays in a 1280px container with fluid side gutters. Three fluid values set the page rhythm; a fixed scale handles spacing inside components.

- **Section** (`--space-section`): above and below every section. Sections are divided by a 3px ink rule.
- **Head** (`--space-head`): from a section heading to its content.
- **Gutter** (`--space-gutter`): side padding on the container.

The fixed scale is mostly steps of 4 and 8: tight inside a group, generous between groups.

- **3xs** (4px): tag padding, optical nudges.
- **2xs** (8px): icon to label in buttons.
- **xs** (12px): button groups, heading to text in an item.
- **s** (16px): tile footer, small gaps.
- **m** (20px): bento gap, footer nav, card stacks.
- **l** (24px): button padding, inside tiles and bands, nav gap.
- **xl** (32px): hero stack, item tops.
- **2xl** (40px): item bottoms, panel padding.
- **3xl** (56px): large panel padding.

### Breakpoints

- **Phone** (≤ 640px): single-column bento, why list and step bands stack; band copy left-aligns.
- **Tablet** (641-980px): nav links hide (Contact stays), hero and project card stack with the stage on top, bento drops to two columns.
- **Desktop** (981px+): max 1280.

## Elevation & Depth

Flat. No box shadows, no blur, no gradients. Every surface sits on the same plane, like ink on paper. Depth comes from tilt and overlap: stickers rotated 5-12° over an edge, the browser frame tilted 2° on its stage, the highlight tilted -2°.

### Grain

A fixed noise layer over the whole page at 22% multiply, so the cream reads as paper. Page level only, never per component.

### Named Rules

**The Flat Plane Rule.** No offset or soft shadows on anything. If a block needs to stand out, give it a colour field or a tilt.

## Shapes

Round, never sharp. One 3px solid ink stroke (`--stroke`) for borders, dividers and icon strokes. A 2px fine stroke (`--stroke-fine`) only for tiny details under 16px, like browser dots. 3px dashed only for placeholders.

- **Pill** (`--radius-pill`, 999px): buttons, nav, tags, highlight.
- **Panel** (`--radius-panel`, 28px): cards, tiles, bands, stages.
- **Card** (`--radius-card`, 18px): inner boxes, swatches, placeholders.
- **Frame** (`--radius-frame`, 14px): browser frames.
- **Round** (`--radius-round`, 50%): go buttons, ovals, dots.

### Icons

Drawn on a 24px grid with a 3px ink stroke and square ends. Pixel shapes use solid squares. Set: arrow, arrow-up-right, pixel-stair, pixel-quote, go, window-dots.

### Named Rules

**The Nested Radius Rule.** A panel nested in a 28px box takes 25px so its edge follows the inside of the stroke.

## Components

### Buttons

- **Shape:** always a pill with a 3px ink stroke and an uppercase label.
- **Arrow:** points where it goes: right for an action, up-right for another page.
- **Primary:** yellow fill, ink label.
- **Outline:** transparent fill, ink label.
- **Ink:** ink fill, cream label. **Ink on yellow:** ink fill, yellow label, for the CTA band.
- **Sizes:** large (14/24 padding, Label M), medium (12/22), small (10/20, Label S, min-height 44px). All clear a 44px touch target.
- **Go:** 52px round button with the go icon; leans with its tile.
- **Hover:** pill tilt, `rotate(-2deg) scale(1.03)` over 150ms spring. **Focus:** 3px ink outline, 3px offset.

**The One Filled Button Rule.** Never two filled buttons side by side. One filled, then an outline or a text link.

### Links

- **Nav link:** Label S, no underline until hover.
- **Text link:** Body bold, always underlined.
- **Footer link:** Label S in cream, underlined.
- The underline is always 3px thick with a 5px offset.

### Tag and highlight

- **Tag:** labels a type of work. Pill, 3px stroke, Tag type, 4px 14px padding.
- **Highlight:** marks one phrase in a display heading. Pink pill, tilted -2°.

### Stickers

Slapped on at an angle, overlapping an edge. One or two per section at most. Decoration only: hidden from screen readers unless the words matter.

- **Oval:** display text in an ellipse, tilted 5-6°.
- **Starburst:** blue, tilted ~12°.

### Browser frame

Yellow bar with three 2px-stroked dots, 14px radius, 3:2 image.

### Placeholder

Dashed 3px stroke, 18px radius, names the missing asset (for example "[Illustration: Pixelhop character]").

### Navigation

- **Nav pill:** logo, links and Contact in one outlined pill that fills the container. Logo is divided from the links by a 3px rule. Contact is a small button.
- **Mobile:** under 980px the links hide and Contact stays.

### Section head

Display M heading on the left. On the right, either a small button or a short bold line, aligned to the baseline.

### Service tile

A whole colour field: name at the top, a line and the go button at the bottom. The whole tile is the link. Three shapes in a bento: feature (with art, spans two rows, Title L), regular, and wide (spans two columns). Hover leans `rotate(-0.6deg)`.

### Project card

Info block on yellow, the site in a 2°-tilted browser frame on a pink stage, a burst sticker over the seam. Hover straightens the frame. Below 980px the stage stacks on top.

### Why item

Title M and one short paragraph under a 3px rule. Sits in a two-column list on the green field.

### Step band

A full-width row: Display L name on the left, one bold line on the right. Bands stack inside one 28px outline, split by 3px rules. Hover nudges the name 12px right.

### Quote

Pixel quote marks on a yellow panel, Body XL quote, a Small credit, and a pink oval sticker.

### CTA band

Yellow field, Display L heading, ink-on-yellow button and an email text link.

### Footer

On ink. Display XL wordmark, Label S cream links, then the copyright.

### Motion

- **Pill tilt** (`rotate(-2deg) scale(1.03)`, 150ms): buttons, pills.
- **Lean** (`rotate(-0.6deg)`, 200ms): tiles, panels.
- **Nudge** (`translateX(8px)` or +12px padding, 200ms): rows, step bands.
- **Underline** (3px, offset 5px, instant): nav and text links.
- **Spring ease** (`--ease-spring`, `cubic-bezier(.2, .9, .3, 1.4)`): overshoots a touch, then settles.
- **Durations:** `--dur-fast` 150ms, `--dur-base` 200ms, `--dur-slow` 250ms (big images, like the project frame straightening).
- Off when the visitor asks for reduced motion.

## Do's and Don'ts

### Do:

- **Do** use one 3px ink stroke for every border, divider and icon.
- **Do** round everything: pills for controls, 28px for panels, 25px for a panel nested inside one.
- **Do** set text in ink on every colour, and cream only on ink.
- **Do** give each ink its job, and use orange for one field per page at most.
- **Do** keep display type uppercase, width 125%, weight 900, tight leading.
- **Do** pair one filled button with an outline or a text link.
- **Do** use springy hover motion and turn it off for reduced motion.
- **Do** keep stickers to one or two per section, hidden from screen readers unless the words matter.

### Don't:

- **Don't** use box shadows, offset shadows, blur or gradients.
- **Don't** use sharp corners.
- **Don't** set text in white or grey, or cream on any colour field.
- **Don't** set a sentence of body copy in the display voice.
- **Don't** put two filled buttons side by side.
- **Don't** apply grain per component; it is page level only.
