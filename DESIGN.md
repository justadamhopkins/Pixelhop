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
  inner: '10px'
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
  button-outline-on-ink:
    backgroundColor: 'transparent'
    textColor: '{colors.cream}'
    typography: '{typography.label-m}'
    rounded: '{rounded.pill}'
    padding: '14px 24px'
  button-small:
    backgroundColor: 'transparent'
    textColor: '{colors.ink}'
    typography: '{typography.label-s}'
    rounded: '{rounded.pill}'
    padding: '10px 20px'
  button-icon:
    backgroundColor: '{colors.yellow}'
    textColor: '{colors.ink}'
    rounded: '{rounded.round}'
    size: '44px'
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
  input:
    backgroundColor: '{colors.cream}'
    textColor: '{colors.ink}'
    typography: '{typography.body}'
    rounded: '{rounded.frame}'
    padding: '0 16px'
    height: '56px'
  input-focus:
    backgroundColor: '{colors.yellow}'
    textColor: '{colors.ink}'
  input-error:
    backgroundColor: '{colors.orange}'
    textColor: '{colors.ink}'
  chip:
    backgroundColor: 'transparent'
    textColor: '{colors.ink}'
    typography: '{typography.label-s}'
    rounded: '{rounded.pill}'
    padding: '0 18px'
    height: '48px'
  chip-checked:
    backgroundColor: '{colors.pink}'
    textColor: '{colors.ink}'
  number-badge:
    backgroundColor: '{colors.cream}'
    textColor: '{colors.ink}'
    rounded: '{rounded.round}'
    size: '44px'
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
  next-launch:
    backgroundColor: '{colors.yellow}'
    textColor: '{colors.ink}'
    typography: '{typography.display-l}'
    rounded: '{rounded.panel}'
  menu-panel:
    backgroundColor: '{colors.cream}'
    textColor: '{colors.ink}'
    padding: '24px 20px 32px'
    width: '80%'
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

Things move like a sticker being nudged. Hover gives small springy wobbles: pills tilt, tiles lean, rows nudge sideways. Stickers are slapped on at an angle, overlapping an edge. Each page head gets one moment of its own.

**Key Characteristics:**

- One 3px ink stroke on everything: borders, dividers, icon strokes.
- Round, never sharp: pills for controls, 28px panels for blocks.
- Flat: no box shadows, no blur, no gradients.
- Cream paper, ink, and five flat inks used as whole fields.
- Archivo only: display at width 125% / weight 900 uppercase, text at width 100%.
- Springy hover motion, off under reduced motion.
- Content in a 1440px container.

## Colors

Cream paper and ink, plus five flat inks used as whole fields.

### Primary

- **Yellow** (`--color-yellow`): main action, menu button, focus fill on inputs, browser bars, logo dot, project card info block, Next launch field, contact form field, current step.

### Secondary

- **Pink** (`--color-pink`): highlight pill, selected state (checked chips, current page on the Contact pill), text selection, project and case study stage.
- **Green** (`--color-green`): hero stage, why section field, logo mark.
- **Blue** (`--color-blue`): stamp stickers, a service tile, the About stage.

### Tertiary

- **Orange** (`--color-orange`): accent. The feature service tile. Error fill on inputs, the error summary and the alert. The rare one.

### Neutral

- **Cream** (`--color-cream`): the page. Page background, light text on ink, panels inside colour fields, inputs at rest.
- **Ink** (`--color-ink`): text, strokes, icons, dark buttons, page heads on ink, footer.
- **Scrim** (`--scrim`, ink at 60%): behind the mobile menu only. Covers the page and closes the menu when tapped.

Rough share on a page: cream 52, ink 18, yellow 10, pink 7, green 6, blue 5, orange 3.

### State colours

States swap the fill, never the stroke. Text stays ink.

- **Focus:** yellow fill plus the ink ring. Inputs while typing.
- **Selected:** pink fill. Checked chips, current page.
- **Error:** orange fill. Invalid inputs, with a message under them.
- **Text selection:** pink, ink text, page wide.

### Named Rules

**The Ink-On-Everything Rule.** Text is ink on every colour, cream only on ink. Never white, never grey. Ink passes AA on every field (cream 14.5, yellow 11.1, pink 8.0, orange 6.5, green 6.6, blue 5.9). Cream text fails on every ink field.

**The One Orange Rule.** Orange is the rare one: one field per page at most. Error states are the one exception.

**The Whole-Field Rule.** Inks are used as complete fields (a section, a tile, a band, a sticker), each with its own job.

**The One Scrim Rule.** The scrim is the only see-through value allowed.

## Typography

**Display Font:** Archivo variable, width 125%, weight 900, uppercase (with sans-serif)
**Body Font:** Archivo variable, width 100%, weights 400 / 600 / 700 / 800 (with sans-serif)

**Character:** One family used two ways. Display is stretched wide and black, set with tight leading and negative tracking so stacked lines read as one block. Text is plain and sentence case. Archivo's width axis runs 62 to 125%; the letter wipe on page heads uses the full range.

### Hierarchy

Fluid sizes run from a 390px phone to the 1440px container.

- **Display XL** (900, 48→128px, 0.8, -0.04em): footer wordmark.
- **Display L** (900, 48→104px, 0.85, -0.035em): step bands, CTA heading, Next launch.
- **Display M** (900, 40→88px, 0.88, -0.03em): section headings, case study name.
- **Display S** (900, 40→72px, 0.9, -0.035em): hero h1, project title, quote heading.
- **Title L** (900, 34→48px, 0.9, -0.02em): feature service tile.
- **Title M** (900, 24→34px, 1, -0.01em): why items, detail blocks, board headings.
- **Title S** (900, 22→28px, 0.95, -0.02em): service tiles.
- **Body XL** (700, 22→30px, 1.3): client quotes.
- **Body L** (400, 18→21px, 1.45): hero and CTA intro, page head ledes.
- **Body** (400 or 600, 17px, 1.5): default text, tile copy at 600, input values at 600.
- **Small** (600, 15px, 1.45): captions, quote credit, hints, form note. Error messages at 800.
- **Label M** (800, 15px, 1, uppercase): large buttons.
- **Label S** (700-800, 14px, 1, uppercase): nav links, small buttons, form labels, chips, footer.
- **Tag** (800, 13px, 1.5, uppercase): tags and stickers.

Page heads are display letters sized to fill the container, not a step on this scale.

### Named Rules

**The Display Shouts Rule.** Display is for headings, tile names, stickers and the wordmark only. Always uppercase, always tight leading, never for a sentence of body copy.

**The Text Talks Rule.** Sentence case, plain words. Bold 700 for intros and short lines that sit beside a heading.

**The Short Measure Rule.** Body at 42 to 46 characters, tile copy at 34, side notes at 24 to 26. Headings and short lines balance.

## Layout

Content stays in a 1440px container with fluid side gutters. Three fluid values set the page rhythm; a fixed scale handles spacing inside components.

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

### Grids

Four grids cover every page. Everything drops to one column on a phone.

- **Container:** max 1440, gutter clamp(20, 4vw, 56). Header, every section, footer.
- **Split:** 2 × 1fr, gap clamp(32, 5vw, 80). Hero, contact form, 404, next launch.
- **Bento:** 3 × 1fr, gap 20. Services: one feature tile, one wide tile.
- **Phone:** 1 column, gutter 20. Stages stack above their copy.

### Breakpoints

- **Phone** (≤ 640px): one column; why list and step bands stack; band copy left-aligns; the contact grid goes to one column.
- **Tablet** (641-980px): nav links and Contact hide and the yellow menu button shows; hero, project card, service rows and about intro stack with the stage on top; bento drops to two columns.
- **Desktop** (981px+): max 1440.

### Touch target

44 × 44 minimum: buttons, chips, links in lists, icon buttons.

## Elevation & Depth

Flat. No box shadows, no blur, no gradients. Every surface sits on the same plane, like ink on paper. Depth comes from tilt and overlap: stickers rotated 5-12° over an edge, the browser frame tilted 2° on its stage, the highlight tilted -2°. The mobile menu panel has no shadow either; the scrim sets it apart.

### Grain

A fixed noise layer over the whole page at 22% multiply, so the cream reads as paper. Page level only, never per component.

### Named Rules

**The Flat Plane Rule.** No offset or soft shadows on anything. If a block needs to stand out, give it a colour field or a tilt.

## Shapes

Round, never sharp. One 3px solid ink stroke (`--stroke`) for borders, dividers and icon strokes. A 2px fine stroke (`--stroke-fine`) only for tiny details under 16px, like browser dots. 3px dashed only for placeholders and slots: dashed means missing.

- **Pill** (`--radius-pill`, 999px): buttons, nav, tags, highlight, chips.
- **Panel** (`--radius-panel`, 28px): cards, tiles, bands, stages.
- **Nested** (`--radius-panel-inner`, 25px): a fill or panel inside a 28px box.
- **Card** (`--radius-card`, 18px): inner boxes, swatches, placeholders, the contact sheet.
- **Frame** (`--radius-frame`, 14px): browser frames, inputs.
- **Inner** (`--radius-inner`, 10px): image placeholder inside a frame.
- **Round** (`--radius-round`, 50%): go buttons, icon buttons, badges, ovals, dots.

### Focus ring

3px ink outline, 3px offset. On ink it turns cream (`--focus`).

### Icons

Drawn on a 24px grid with a 3px ink stroke and square ends. Pixel shapes use solid squares. Set: arrow, arrow-up-right, pixel-stair, pixel-quote, go, window-dots, menu, close, error, bunny.

### Named Rules

**The Nested Radius Rule.** A panel nested in a 28px box takes 25px so its edge follows the inside of the stroke.

## Components

Parts marked **proposed** are ones the site needs but no page shows yet. Parts marked **not on a page yet** are designed but unused.

### Buttons

- **Shape:** always a pill with a 3px ink stroke and an uppercase label.
- **Arrow:** points where it goes: right for an action, up-right for another page.
- **Primary:** yellow fill, ink label.
- **Outline:** transparent fill, ink label.
- **Ink:** ink fill, cream label. **Ink on yellow:** ink fill, yellow label, on yellow fields.
- **Outline on ink:** cream stroke, cream label.
- **Sizes:** large (14/24 padding, Label M, 52 tall), medium (12/22, 48 tall), small (10/20, Label S, 44 tall). All clear a 44px touch target.
- **Go:** 52px round button with the go icon; leans with its tile.
- **Icon button:** 44px round, yellow, one 20px icon. Opens and closes the phone menu. Always has an aria-label.
- **Hover:** pill tilt, `rotate(-2deg) scale(1.03)` over 150ms spring. **Focus:** the focus ring, cream on ink.
- **Disabled (proposed):** dashed stroke, no fill, no hover. Never grey. `aria-disabled="true"`.
- **Sending (proposed):** yellow stays; three pixel squares blink in turn and hold still with reduced motion. `aria-busy="true"`.

**The One Filled Button Rule.** Never two filled buttons side by side. One filled, then an outline or a text link.

### Links

- **Nav link:** Label S, no underline until hover. The current page takes the 3px underline.
- **Current page on Contact:** the Contact pill turns pink. `aria-current="page"`.
- **Text link:** Body bold, always underlined. Hover fills yellow behind the words.
- **Text link on ink:** cream. Hover fills yellow, words turn ink.
- **Footer link:** Label S in cream, underlined.
- The underline is always 3px thick with a 5px offset.

### Tag and highlight

- **Tag:** labels a type of work. Pill, 3px stroke, Tag type, 4px 14px padding.
- **Highlight:** marks one phrase in a display heading. Pink pill, tilted -2°, 0.04em 0.3em 0.1em padding.

### Stickers

Slapped on at an angle, overlapping an edge. One or two per section at most. Decoration only: hidden from screen readers unless the words matter.

- **Stamp:** round, blue, tilted -8°, a status word.
- **Ring stamp:** ring text, yellow and pink, tilted -12°.
- **Oval:** display text in an ellipse, tilted 5-6°.

### Browser frame

Yellow bar with three 2px-stroked dots, 14px radius, 3:2 image.

### Slots and placeholders

Dashed means missing. Each one names what goes there (for example "[Illustration: Pixelhop character]").

- **Placeholder:** dashed 3px stroke, 18px radius.
- **Browser slot:** dashed frame, 14px, tilted 2°. In the Next launch block.
- **Text placeholder:** dashed 18px box, Small bold. Copy still to write.
- **Image placeholder:** 3:2, dashed, 10px inside a 14px frame.

### Display letters

Page heads are built from these. The real words sit in a visually hidden span. The bunny can stand in for an O.

- **Letter tile:** one letter per cell, width 100%, 3px dividers, yellow and cream alternate, bunny cell on ink. Work, Services, footer wordmark.
- **Outline display:** two outlined echoes, then the word in cream with an ink stroke. About, Contact.

### Badge and divider

- **Number badge:** 44px round, display numeral at 17px. Steps after sending.
- **Divider:** 3px ink rule between items and in lists. On ink, a 3px cream rule (header band, footer).

### Form fields

All on the contact form. Labels sit above, hints and errors below. Errors say what to fix, never just "invalid".

- **Label:** uppercase 800, with "(optional)" in sentence case 600.
- **Input:** cream, 56 tall, 14px radius, placeholder ink at 55%. Filled values at 600.
- **Focus:** yellow fill plus the focus ring. **Error:** orange fill, message under it, `aria-invalid`.
- **Textarea:** 160 min height, resizes vertically.
- **Error message:** error icon, Small 800, names the fix.
- **Hint:** Small 600, under a field, group or form heading.
- **Choice chip:** radio in a pill, 48 tall. Checked turns pink. Hint under the group.
- **Form note:** Small 600 beside the send button; wraps under it on a phone.
- **Form field:** label, then the error if there is one, then the input, then the hint.
- **Choice group:** a fieldset of choice chips with its legend and hint.
- **Error summary:** orange box at the top of the form. Counts the problems, links each to its field, takes focus on submit.
- **Alert:** orange box when sending fails. Says what happened and what to do next.

### Skip link (proposed)

First stop in the tab order. Hidden until focused, then sits over the top left of the header. Ink pill, cream label, cream focus ring. Jumps to the main landmark.

### Logo

The current stair-step lockup until a new mark is picked. Nav: 40px bunny mark with an 18px word. Footer: wordmark only.

### Navigation

- **Nav pill:** logo, links and Contact in one outlined pill that fills the container. Logo is divided from the links by a 3px rule. Contact is a small button.
- **Under 980px:** the links and Contact hide and the yellow menu button shows.
- **Mobile menu:** scrim over the page, a cream panel 80% wide sliding in from the right with a 3px ink left edge. Menu links in one outline, one colour per row, Start your project at the foot.
- **Menu link:** display link with an arrow. Proposed: hover nudges the arrow 6px right, and the current page takes the 3px underline.

### Page heads

One moment per page. Each has a still state for reduced motion.

- **Letter tiles:** Work and Services. Letters wipe and the bunny hops. Lede under.
- **Outline display:** About. Three stroked lines, the last filled cream with the bunny as the O.
- **Outline display with intro:** Contact. Lede and email link in one row under the letters.
- **Image pan (not on a page yet):** photo inside the letters on ink.

### Section head

Display M heading on the left. On the right, either a small button or a short bold line, aligned to the baseline.

### Hero

Display S heading with a highlight, Body L, an action pair, and a green stage with the browser frame, the hopping bunny and an oval.

### Service tile

A whole colour field: name at the top, a line and the go button at the bottom. The whole tile is the link. Three shapes in a bento: feature (with art, spans two rows, Title L), regular, and wide (spans two columns). Hover leans `rotate(-0.6deg)`.

### Service row

Name, one line, what's included, and a Start your project button on a colour field. The art panel sits on cream and flips to the left on every other row. Rows stack with 20px gaps. Under 980px the art stacks on top.

### Project card

Info block on yellow, the site in a 2°-tilted browser frame on a pink stage, a sticker over the seam. Hover straightens the frame. Below 980px the stage stacks on top.

### Case study

Tilted browser on the pink stage and a sticker, then the case study head (tag, Display M name, one line) and two detail blocks (Title M and a paragraph) under a 3px divider.

### Why item

Title M and one short paragraph under a 3px rule. Sits in a two-column list on the green field.

### Step band

A full-width row: Display L name on the left, one line on the right. Bands stack inside one 28px outline, split by 3px rules. Hover nudges the name 12px right.

### About intro

Who we are copy beside the bunny on a dotted blue stage (24px ink dot grid). Stacks under 980px.

### Next launch

Closes Work, Services and About. Yellow field, Display L heading, the ink button, beside the empty browser slot tilted 2°.

### Contact form

A cream sheet on the yellow field, two-column grid, one column under 640px.

- **Invalid:** error summary first, each field error above its input, orange fields.
- **Failed:** answers kept; the alert says what happened and what to do.
- **Sending:** fields kept; the button shows the blinking pixel squares.
- **Sent:** thanks, the four next steps (number badge, bold name, one line; the current step yellow with a Next tag), then an action pair.

### Error pages

- **404:** three reels spin once and land on 404.
- **500:** OOPS reels, Try again, and the email link.

### Quote (not on a page yet)

Pixel quote marks on a yellow panel, Body XL quote, a Small credit, and an oval sticker.

### CTA band (not on a page yet)

Yellow field, Display L heading, ink-on-yellow button and an email text link. Pages use Next launch instead.

### Footer

On ink. Display XL wordmark, Label S cream links, then the copyright.

### Accessibility

- **Visually hidden** (`.sr-only`, 1px clip-path): display heads that split letters keep the real words for screen readers.
- **Decoration** (`aria-hidden="true"`): stickers, art and icons next to a label.

### Motion

- **Pill tilt** (`rotate(-2deg) scale(1.03)`, 150ms): buttons, pills.
- **Lean** (`rotate(-0.6deg)`, 200ms): tiles, panels.
- **Nudge** (`translateX(8px)` or +12px padding, 200ms): rows, step bands.
- **Underline** (3px, offset 5px, instant): nav and text links.
- **Spring ease** (`--ease-spring`, `cubic-bezier(.2, .9, .3, 1.4)`): overshoots a touch, then settles.
- **Durations:** `--dur-fast` 150ms, `--dur-base` 200ms, `--dur-slow` 250ms (big images, like the project frame straightening).
- **Page head moments:**
  - **Letter wipe:** width 100 → 62 → 100%, 4s loop, 0.12s stagger. Still: full width.
  - **Bunny hop:** up 12% and back, 1.8s loop. Still: sits on the line.
  - **Image pan:** photo inside the letters drifts 30 → 80% over 14s. Still: framed at 30%.
  - **Reel spin:** 404 and 500, spins once then lands, 3.4s. Still: shows the code.
- Off when the visitor asks for reduced motion.

## Do's and Don'ts

### Do:

- **Do** use one 3px ink stroke for every border, divider and icon.
- **Do** round everything: pills for controls, 28px for panels, 25px for a panel nested inside one.
- **Do** set text in ink on every colour, and cream only on ink.
- **Do** give each ink its job, and use orange for one field per page at most, except for error states.
- **Do** show state by swapping the fill: yellow for focus, pink for selected, orange for error.
- **Do** keep display type uppercase, width 125%, weight 900, tight leading.
- **Do** pair one filled button with an outline or a text link.
- **Do** use springy hover motion and turn it off for reduced motion.
- **Do** give each page head one moment, with a still state.
- **Do** keep stickers to one or two per section, hidden from screen readers unless the words matter.
- **Do** keep every control at 44 × 44 or larger.

### Don't:

- **Don't** use box shadows, offset shadows, blur or gradients.
- **Don't** use sharp corners.
- **Don't** set text in white or grey, or cream on any colour field.
- **Don't** grey out a disabled control; use a dashed stroke.
- **Don't** use any see-through value except the 60% scrim.
- **Don't** set a sentence of body copy in the display voice.
- **Don't** put two filled buttons side by side.
- **Don't** apply grain per component; it is page level only.
