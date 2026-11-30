---
name: Pixelhop
description: AI-native web studio. Flat print inks, square blocks, hard ink shadows.
colors:
  process-yellow: 'oklch(0.8789 0.1617 90.94)'
  fluoro-pink: 'oklch(0.7237 0.1857 1.36)'
  riso-blue: 'oklch(0.6371 0.1953 259.51)'
  mint-green: 'oklch(0.7968 0.1636 159.69)'
  press-black: 'oklch(0.1776 0 0)'
  newsprint-cream: 'oklch(0.9879 0.0163 91.55)'
typography:
  display:
    fontFamily: 'Archivo Black, sans-serif'
    fontSize: 'clamp(2.986rem, 1.836rem + 5.752vw, 7.013rem)'
    fontWeight: 400
    lineHeight: 0.92
  headline:
    fontFamily: 'Archivo Black, sans-serif'
    fontSize: 'clamp(2.488rem, 1.696rem + 3.961vw, 5.261rem)'
    fontWeight: 400
    lineHeight: 0.95
  title:
    fontFamily: 'Archivo Black, sans-serif'
    fontSize: 'clamp(1.44rem, 1.217rem + 1.116vw, 2.221rem)'
    fontWeight: 400
    lineHeight: 1.05
  tile:
    fontFamily: 'Archivo Black, sans-serif'
    fontSize: 'clamp(1.2rem, 1.067rem + 0.6661vw, 1.666rem)'
    fontWeight: 400
    lineHeight: 1.05
  body-lg:
    fontFamily: 'Space Grotesk, sans-serif'
    fontSize: 'clamp(1.2rem, 1.067rem + 0.6661vw, 1.666rem)'
    fontWeight: 500
    lineHeight: 1.5
  body:
    fontFamily: 'Space Grotesk, sans-serif'
    fontSize: 'clamp(1rem, 0.9286rem + 0.3571vw, 1.25rem)'
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: 'Space Grotesk, sans-serif'
    fontSize: 'clamp(0.8331rem, 0.8033rem + 0.1491vw, 0.9375rem)'
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: 'Space Grotesk, sans-serif'
    fontSize: 'clamp(0.8331rem, 0.8033rem + 0.1491vw, 0.9375rem)'
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: '0.14em'
  tag:
    fontFamily: 'Space Grotesk, sans-serif'
    fontSize: 'clamp(0.8331rem, 0.8033rem + 0.1491vw, 0.9375rem)'
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: '0.08em'
  quote:
    fontFamily: 'Space Grotesk, sans-serif'
    fontSize: 'clamp(1.44rem, 1.217rem + 1.116vw, 2.221rem)'
    fontWeight: 700
    lineHeight: 1.25
rounded:
  none: '0px'
spacing:
  space-3xs: 'clamp(0.25rem, 0.2321rem + 0.08929vw, 0.3125rem)'
  space-2xs: 'clamp(0.5rem, 0.4643rem + 0.1786vw, 0.625rem)'
  space-xs: 'clamp(0.75rem, 0.6964rem + 0.2679vw, 0.9375rem)'
  space-s: 'clamp(1rem, 0.9286rem + 0.3571vw, 1.25rem)'
  space-m: 'clamp(1.5rem, 1.393rem + 0.5357vw, 1.875rem)'
  space-l: 'clamp(2rem, 1.857rem + 0.7143vw, 2.5rem)'
  space-xl: 'clamp(3rem, 2.786rem + 1.071vw, 3.75rem)'
  space-2xl: 'clamp(4rem, 3.714rem + 1.429vw, 5rem)'
  space-3xl: 'clamp(6rem, 5.571rem + 2.143vw, 7.5rem)'
  space-2xl-3xl: 'clamp(4rem, 3rem + 5vw, 7.5rem)'
  space-s-xl: 'clamp(1rem, 0.2143rem + 3.929vw, 3.75rem)'
components:
  button-primary:
    backgroundColor: '{colors.process-yellow}'
    textColor: '{colors.press-black}'
    rounded: '{rounded.none}'
    padding: '13px 24px'
  button-secondary:
    backgroundColor: '{colors.newsprint-cream}'
    textColor: '{colors.press-black}'
    rounded: '{rounded.none}'
    padding: '13px 24px'
  button-on-ink:
    backgroundColor: '{colors.process-yellow}'
    textColor: '{colors.press-black}'
    rounded: '{rounded.none}'
    padding: '13px 24px'
  card:
    backgroundColor: '{colors.newsprint-cream}'
    textColor: '{colors.press-black}'
    rounded: '{rounded.none}'
    padding: '{spacing.space-m}'
  card-yellow:
    backgroundColor: '{colors.process-yellow}'
    textColor: '{colors.press-black}'
    rounded: '{rounded.none}'
    padding: '{spacing.space-m}'
  card-pink:
    backgroundColor: '{colors.fluoro-pink}'
    textColor: '{colors.press-black}'
    rounded: '{rounded.none}'
    padding: '{spacing.space-m}'
  card-blue:
    backgroundColor: '{colors.riso-blue}'
    textColor: '{colors.press-black}'
    rounded: '{rounded.none}'
    padding: '{spacing.space-m}'
  card-green:
    backgroundColor: '{colors.mint-green}'
    textColor: '{colors.press-black}'
    rounded: '{rounded.none}'
    padding: '{spacing.space-m}'
  tag:
    backgroundColor: 'transparent'
    textColor: '{colors.press-black}'
    typography: '{typography.tag}'
    rounded: '{rounded.none}'
    padding: '5px 10px'
  sticker:
    backgroundColor: '{colors.process-yellow}'
    textColor: '{colors.press-black}'
    typography: '{typography.tag}'
    rounded: '{rounded.none}'
    padding: '8px 14px'
  nav-link:
    backgroundColor: 'transparent'
    textColor: '{colors.press-black}'
    rounded: '{rounded.none}'
    padding: '7px 12px'
  nav-link-current:
    backgroundColor: '{colors.process-yellow}'
    textColor: '{colors.press-black}'
    rounded: '{rounded.none}'
    padding: '7px 12px'
---

# Design System: Pixelhop

## Overview

**Creative North Star: "The Print Shop Poster"**

Pixelhop looks like something pulled off a screen-print bed: flat inks laid down in solid blocks, heavy black outlines, chunky uppercase type and stickers slapped on at an angle. Nothing is glossy or simulated. Every surface is a flat sheet of colour with a hard black edge, and depth comes from a second ink pass offset behind it, not from light.

The mood is loud, warm and confident. Colour arrives in whole sections (a yellow band, a pink band, a blue band) rather than in timid accents, and display type is set big enough to read across a room. The warmth comes from the cream stock underneath and the friendly, plain copy. Loud never means corporate: this is a print shop, not a SaaS dashboard.

Controls are physical. Buttons and interactive cards sit on a hard ink shadow and press down into it when touched, like a block being pushed into the page. That press is the system's signature interaction.

Rejected outright: rounded corners anywhere, and the generic SaaS look (glassy panels, purple gradients, stock 3D illustration, soft floating cards).

**Key Characteristics:**

- Square corners on everything: the radius scale is reset to zero.
- 3px Press Black borders on every block, tag, tile and section edge.
- Hard offset ink shadows (3/4/6/10px, no blur) instead of light-based elevation.
- Whole-section colour bands in four flat inks on Newsprint Cream stock.
- Uppercase Archivo Black for headings, Space Grotesk for everything read.
- Fluid type and spacing (Utopia clamps from 320px to 1440px), no fixed breakpoint jumps for size.

## Colors

Four flat process inks and a black key plate, printed on warm cream stock. All values are stored as OKLCH primitives (`src/styles/primitives.css`) and reached only through semantic tokens (`src/styles/theme.css`).

### Primary

- **Process Yellow** (#FFD23F): the brand ink. Primary buttons, the current nav link, nav hover, the `Highlight` mark behind emphasised title words, stickers, yellow section bands and text selection. Text on it is always Press Black.

### Secondary

- **Fluoro Pink** (#FF6B9E): a full-section band colour, pink tags and pink stickers. Used as a whole field, never as a thin accent line.
- **Riso Blue** (#3A86FF): a full-section band colour and blue tags. It is also the focus ring colour (`--color-focus`), on Cream and Press Black. Yellow, blue and pink section bands switch `--color-focus` to Press Black, because a blue ring vanishes on blue and fails 3:1 on yellow and pink.

### Tertiary

- **Mint Green** (#3DDC97): green tags and the fourth service card. The rarest ink; there is no green section band.

### Neutral

- **Press Black** (#111111): the key plate. All borders, all hard shadows, body text, and the dark `onInk` section band.
- **Newsprint Cream** (#FFFBEF): the paper. Page background, card and secondary button fill, text on Press Black.
- **Placeholder** (Press Black mixed 60% into Newsprint Cream): input placeholder text only.

### Named Rules

**The Black Key Rule.** Every ink block gets a 3px Press Black edge. Colour never sits on the page without its outline.

**The Black-On-Ink Rule.** Text on yellow, pink, blue and green is always Press Black, never white. Cream text appears only on Press Black.

**The Whole-Field Rule.** Secondary inks are used as complete fields (a section, a tag, a sticker), not as hairlines, gradients or tints.

## Typography

**Display Font:** Archivo Black (with sans-serif)
**Body Font:** Space Grotesk 400/500/700 (with sans-serif)

**Character:** A heavy poster grotesque shouting in capitals, paired with a slightly quirky geometric sans that stays readable at body sizes. Headings are set tight (line-height under 1) so stacked lines read as one printed block.

### Hierarchy

- **Display XL** (400, 44px→184px, 0.86, -0.02em, uppercase): the `TextHero` `h1`, so a short page title spans the band on desktop. Its highlighted word is a block `Highlight`: 3px border, Large shadow, tilted -2°.
- **Display** (400, 47.78px→112.2px, 0.92, uppercase): the home `Hero` `h1`.
- **Headline** (400, 39.81px→84.17px, 0.95, uppercase): section `h2`s.
- **Title** (400, 23.04px→35.54px, 1.05, uppercase): card and step `h3`s, mobile nav links.
- **Tile** (400, 19.2px→26.66px, 1.05, uppercase): numbered link tiles (`TileGrid`); not used on the home page.
- **Body Large** (Space Grotesk 500, 19.2px→26.66px, 1.5): intros and XL button labels.
- **Body** (400, 16px→20px, 1.5): running text, default button labels (bold).
- **Small** (400, 13.33px→15px, 1.5): secondary copy, sentence-case tags.
- **Label** (700, small size, 0.14em tracking, uppercase): eyebrows such as "Why Pixelhop", led by a 12px square. Eyebrows carry no section numbers.
- **Tag** (700, small size, 0.08em tracking, uppercase): tags and stickers.
- **Quote** (700, title size, 1.25): testimonial quotes, in Space Grotesk rather than the display face.
- **Number** (Archivo Black 400, body size): index numbers like "01".

### Named Rules

**The Shout-And-Talk Rule.** Archivo Black is for headings, tiles and numbers only, always uppercase. Anything a visitor reads as a sentence is Space Grotesk.

**The Square Bullet Rule.** Lists use a 10px solid square in the current text colour (`list-square`), never a round bullet.

## Layout

Two containers: `site` (90rem / 1440px) for full-width structure such as the header and footer, and `content` (82.5rem / 1320px) for section content. Sections are full-bleed colour bands stacked vertically, each closed by a 3px Press Black bottom border, so the page reads as a stack of printed strips.

Spacing is a fluid Utopia scale (`space-3xs` to `space-3xl`, plus the `space-2xl-3xl` and `space-s-xl` pairs) that interpolates between 320px and 1440px viewports. Section padding is `space-2xl-3xl` top and bottom (64px→120px); the gap between a section's header and its content is `space-xl`. Card padding is `space-m` (medium) or `space-l` (large).

Size changes come from fluid clamps, not breakpoint jumps. Breakpoints change structure only: grids collapse to one column on small screens, and the desktop nav gives way to a right-hand off-canvas menu at 80% width.

## Elevation & Depth

Depth is a second ink pass, not light. Shadows are hard, unblurred Press Black offsets down and to the right, so a raised block looks like it was printed slightly off-register over its own black shape. There are no blurred or ambient shadows in the incumbent system. The one translucent effect is the off-canvas menu backdrop (cream at 78% with a 2px blur).

### Shadow Vocabulary

- **Pressed** (`box-shadow: 3px 3px 0 var(--color-ink)`): the hover state of a button, when it has pushed partway down.
- **Small** (`box-shadow: 4px 4px 0 var(--color-ink)`): small buttons, stickers, tiles with a shadow.
- **Medium** (`box-shadow: 6px 6px 0 var(--color-ink)`): large and medium buttons, medium cards, browser frames. The off-canvas menu uses the same 6px offset leftwards.
- **Large** (`box-shadow: 10px 10px 0 var(--color-ink)`): XL buttons, large cards, and the hover state of interactive cards.

### Named Rules

**The Press-In Rule.** A button's shadow is the depth it can travel. On hover it translates 3px down-right and drops to the Pressed shadow; on active it translates 6px and the shadow disappears. Disabled buttons sit flat with a dashed border.

**The Lift Rule.** Interactive cards move the other way: on hover they lift 2px up-left and grow to the Large shadow.

## Shapes

Strictly rectilinear. The radius scale is reset to zero, so every button, card, tag, tile, dialog and frame has square corners. Form comes from 3px borders, and the only non-orthogonal gesture is the sticker's ±3° tilt. The `BrowserFrame` (a bar with square "dots" and a URL field, all outlined) frames project imagery as a printed screen rather than a device mockup.

### Named Rules

**The Square Corner Rule.** No border radius, ever. Not on buttons, avatars, images or focus rings.

## Components

### Buttons

Pressable ink blocks: every button sits on its shadow and pushes into it.

- **Shape:** square corners, 3px border, minimum width 96px.
- **Primary:** Process Yellow fill, Press Black border and text, bold label.
- **Secondary:** Newsprint Cream fill, Press Black border and text.
- **On Ink:** for Press Black sections: Process Yellow fill with a Newsprint Cream border and a Process Yellow shadow.
- **Sizes:** XL (28px × 15px padding, Body Large, Large shadow), LG (24px × 13px, Medium shadow), MD (20px × 9px, Medium shadow), SM (16px × 9px, Small shadow).
- **Hover / Active / Disabled:** see the Press-In Rule. Transitions run at 120ms; reduced motion cuts them to 1ms.
- **Focus:** 3px outline offset 4px: Riso Blue on Cream and Press Black sections, Press Black on yellow, blue and pink sections.

### Cards / Containers

- **Corner Style:** square.
- **Background:** Newsprint Cream (default), or a flat ink: Process Yellow, Fluoro Pink, Riso Blue or Mint Green. Text stays Press Black on every ink.
- **The Ink Run Rule.** A set of sibling cards on a Cream section can each take the next ink in a fixed order (yellow, pink, blue, mint), like a run of test sheets. The home page service cards do this. Use it only on Cream sections, never on a section band of the same ink, and keep single cards Cream.
- **Shadow Strategy:** Medium or Large hard shadow at rest; interactive cards lift on hover (see the Lift Rule).
- **Border:** 3px Press Black.
- **Internal Padding:** `space-m` or `space-l`; full-bleed cards drop padding for edge-to-edge imagery.
- `ProjectCard` and `ServiceCard` are compound cards built on this base.

### Tags and Stickers

- **Tag:** a flat outlined label: 3px border, transparent or a Fluoro Pink / Riso Blue / Mint Green fill, uppercase Tag type or sentence-case Small bold. No shadow.
- **Sticker:** a tag that has been slapped on. It has a Small shadow and a ±3° tilt, in Process Yellow, Fluoro Pink or Cream. It carries status notes such as "Launching soon" or "Sample quote".

### Navigation

- **Desktop:** bold Body links with a transparent 3px border. Hover fills them with Process Yellow; the current page (`aria-current="page"`) gets a Press Black border and a Yellow fill.
- **Mobile:** a right-hand off-canvas dialog (80% width, cream, 3px left border, 6px leftward hard shadow) with large Title-size links, sliding in over 280ms.
- The header hides on scroll down and returns on scroll up (`HeadRoom`).

### Eyebrows and Highlights

- **Eyebrow:** an uppercase Label ("Services") led by a 12px solid square in the current colour; it turns Process Yellow on Press Black sections.
- **Highlight:** emphasised title words sit on a Process Yellow (or Cream) block that wraps line by line (`box-decoration-break: clone`), like a marker pass over the print.

### Section Bands

A section is a full-width band in Cream, Process Yellow, Riso Blue, Fluoro Pink or Press Black, padded `space-2xl-3xl`, closed by a 3px Press Black bottom border. The module that renders a section chooses its colour; page data never does.

## Do's and Don'ts

### Do:

- **Do** outline every coloured block, tag, tile and section with a 3px Press Black border.
- **Do** use hard, unblurred Press Black offset shadows (3/4/6/10px) for depth.
- **Do** make buttons press into their shadow on hover (3px) and active (6px).
- **Do** set headings in uppercase Archivo Black and anything read as a sentence in Space Grotesk.
- **Do** use Press Black text on every ink colour, and Cream text only on Press Black.
- **Do** lay colour down as whole section bands, not thin accents.

### Don't:

- **Don't** round any corner: buttons, cards, images, avatars, dialogs or focus rings.
- **Don't** drift into the generic SaaS look: glassy panels, purple gradients, stock 3D illustration, soft floating cards.
- **Don't** set body copy or quotes in Archivo Black, or set Archivo Black in sentence case.
- **Don't** use Riso Blue on small interactive elements where it would hide the focus ring.
- **Don't** reach for the `--palette-*` primitives in components; use the semantic tokens.
