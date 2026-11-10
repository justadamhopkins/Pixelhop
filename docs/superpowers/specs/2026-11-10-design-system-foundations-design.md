# Design system foundations

Date: 2026-11-10

## Goal

Scaffold the foundational colour, spacing, typography, border, shadow and radius tokens for the initial site build, based on the Foundations board of the "Pixelhop neo brutalism ideas" canvas (https://claude.ai/artifact/U1aHvG5GJgDdsit8VDUwtN).

Page boards on the canvas still use pre-Utopia sizes. The Foundations board is the source for sizes.

## Out of scope

- Components, motion and hover/press states.
- `--header-height` (no header yet).
- Automated tests. Verification is manual this round.
- Storybook font loading (next/font only runs through `layout.tsx`).

## Files

All in `src/styles/`.

```
index.css        entry: imports only
primitives.css   raw palette, plain custom properties, no utilities
theme.css        @theme semantic tokens, every token generates utilities
type.css         @utility text roles
base.css         @layer base element defaults
fonts.ts         next/font loaders
```

`index.css`:

```css
@import 'tailwindcss';
@import './primitives.css';
@import './theme.css';
@import './type.css';
@import './base.css';
```

The current `@layer theme, base, mui, components, utilities;` line and `--spacing-siteMaxWidth` are removed.

## PostCSS and Utopia

- Add `postcss-utopia@1.1.0` (exact pin).
- `postcss.config.mjs` plugin order: `@tailwindcss/postcss` first, then `postcss-utopia` with `{ minWidth: 320, maxWidth: 1440 }`.
- Order matters: `@tailwindcss/postcss` inlines the `@import`s, so `postcss-utopia` must run after it to see `utopia.clamp()` in the module files. Probed in a throwaway project: `utopia.clamp()` inside `@theme` passes through Tailwind and resolves to `clamp(...)`.
- Fluid tokens use the two-argument form `utopia.clamp(min, max)` in px; viewports come from the plugin defaults.

Utopia settings: viewport 320 to 1440. Min base 16, ratio 1.2. Max base 20, ratio 1.333.

## Fonts

`fonts.ts` replaces `FONT_NUNITO_SANS` with:

- `FONT_ARCHIVO_BLACK`: Archivo Black, weight 400, variable `--font-archivo-black`.
- `FONT_SPACE_GROTESK`: Space Grotesk, weights 400, 500, 700, variable `--font-space-grotesk`.

Both variables are applied as classes on `<html>` in `src/app/layout.tsx`.

## primitives.css

Raw values, oklch with the original hex in a comment. Plain custom properties in `@layer theme`, not `@theme`, so they generate no utilities. Only `theme.css` references them.

```css
/*
 * Primitive layer: raw values from the Claude Design canvas, stored as oklch()
 * with the original hex alongside.
 * Plain custom properties, not @theme tokens, so they generate no utilities.
 * Only theme.css should reference them; components use the semantic tokens.
 */
@layer theme {
  :root {
    --palette-ink: oklch(0.1776 0 0); /* #111111 */
    --palette-paper: oklch(0.9879 0.0163 91.55); /* #FFFBEF */
    --palette-yellow: oklch(0.8789 0.1617 90.94); /* #FFD23F */
    --palette-pink: oklch(0.7237 0.1857 1.36); /* #FF6B9E */
    --palette-blue: oklch(0.6371 0.1953 259.51); /* #3A86FF */
    --palette-green: oklch(0.7968 0.1636 159.69); /* #3DDC97 */
  }
}
```

## theme.css

One `@theme` block. Header comment:

```css
/*
 * Semantic layer. Every token here generates Tailwind utilities.
 * Colour tokens point at the --palette-* primitives in primitives.css.
 * Fluid values use utopia.clamp(min, max) across 320px to 1440px.
 * Each `initial` reset sits directly above its group, so it never clears
 * a token defined earlier in the block.
 */
```

### Colour

`--color-*: initial;` then:

| Token                  | Value                   |
| ---------------------- | ----------------------- |
| `--color-surface`      | `var(--palette-paper)`  |
| `--color-ink`          | `var(--palette-ink)`    |
| `--color-primary`      | `var(--palette-yellow)` |
| `--color-on-primary`   | `var(--palette-ink)`    |
| `--color-accent-pink`  | `var(--palette-pink)`   |
| `--color-accent-blue`  | `var(--palette-blue)`   |
| `--color-accent-green` | `var(--palette-green)`  |
| `--color-focus`        | `var(--palette-blue)`   |
| `--color-link`         | `var(--palette-ink)`    |
| `--color-link-hover`   | `var(--palette-ink)`    |
| `--color-selection`    | `var(--palette-yellow)` |
| `--color-on-selection` | `var(--palette-ink)`    |

Section backgrounds use `bg-surface`, `bg-ink`, `bg-primary` and `bg-accent-*`.

### Fonts

`--font-*: initial;` then:

- `--font-heading: var(--font-archivo-black), sans-serif`
- `--font-body: var(--font-space-grotesk), sans-serif`

### Text

`--text-*: initial;` then size plus line height per token:

| Token            | Utopia step | Size                         | Line height |
| ---------------- | ----------- | ---------------------------- | ----------- |
| `--text-display` | 6           | `utopia.clamp(47.78, 112.2)` | 0.92        |
| `--text-h2`      | 5           | `utopia.clamp(39.81, 84.17)` | 0.95        |
| `--text-h3`      | 2           | `utopia.clamp(23.04, 35.54)` | 1.05        |
| `--text-body-lg` | 1           | `utopia.clamp(19.2, 26.66)`  | 1.5         |
| `--text-body`    | 0           | `utopia.clamp(16, 20)`       | 1.5         |
| `--text-small`   | -1          | `utopia.clamp(13.33, 15)`    | 1.5         |

Line heights use the `--text-<name>--line-height` convention.

### Tracking

- `--tracking-label: 0.14em`
- `--tracking-tag: 0.08em`

### Spacing

`--spacing-*: initial;` then `--spacing: 0.25rem` restored, so numeric utilities (`p-4`, `size-6`) keep working for fixed sizes. Utopia space scale, multipliers of the 16 to 20 base:

| Token               | Multiplier      | Size                    |
| ------------------- | --------------- | ----------------------- |
| `--spacing-3xs`     | 0.25            | `utopia.clamp(4, 5)`    |
| `--spacing-2xs`     | 0.5             | `utopia.clamp(8, 10)`   |
| `--spacing-xs`      | 0.75            | `utopia.clamp(12, 15)`  |
| `--spacing-s`       | 1               | `utopia.clamp(16, 20)`  |
| `--spacing-m`       | 1.5             | `utopia.clamp(24, 30)`  |
| `--spacing-l`       | 2               | `utopia.clamp(32, 40)`  |
| `--spacing-xl`      | 3               | `utopia.clamp(48, 60)`  |
| `--spacing-2xl`     | 4               | `utopia.clamp(64, 80)`  |
| `--spacing-3xl`     | 6               | `utopia.clamp(96, 120)` |
| `--spacing-2xl-3xl` | section padding | `utopia.clamp(64, 120)` |
| `--spacing-s-xl`    | page edge       | `utopia.clamp(16, 60)`  |

### Layout

Added without a reset, so Tailwind's default containers stay:

- `--container-site: 90rem` (1440, including page edges)
- `--container-content: 82.5rem` (1320)

Breakpoints: Tailwind defaults, unchanged.

### Radius

`--radius-*: initial;` with no tokens after it. Radius is 0 everywhere. `rounded-full` still works as it is not token-based.

### Shadows

Hard offset, no blur. `--shadow-*: initial;` then:

| Token         | Value                          | Use                 |
| ------------- | ------------------------------ | ------------------- |
| `--shadow-sm` | `4px 4px 0 var(--color-ink)`   | fields, chips, tags |
| `--shadow-md` | `6px 6px 0 var(--color-ink)`   | buttons, tiles      |
| `--shadow-lg` | `10px 10px 0 var(--color-ink)` | big cards           |

On Ink grounds the shadow turns Yellow: `shadow-md shadow-primary`. Tailwind wraps the colour in `--tw-shadow-color`, so the swap works (probed).

### Borders

No tokens. Tailwind v4 generates `border-3` and `border-4` from bare numbers. Use `border-3 border-ink` on cards, buttons and fields, `border-4` under the header and over the footer.

## type.css

Text roles as `@utility`. Named `type-*` because `text-*` is taken by the size tokens.

| Utility        | Font    | Size token       | Weight | Case      | Tracking           |
| -------------- | ------- | ---------------- | ------ | --------- | ------------------ |
| `type-display` | heading | `--text-display` | 400    | uppercase |                    |
| `type-h2`      | heading | `--text-h2`      | 400    | uppercase |                    |
| `type-h3`      | heading | `--text-h3`      | 400    | uppercase |                    |
| `type-body-lg` | body    | `--text-body-lg` | 500    |           |                    |
| `type-body`    | body    | `--text-body`    | 400    |           |                    |
| `type-small`   | body    | `--text-small`   | 400    |           |                    |
| `type-label`   | body    | `--text-small`   | 700    | uppercase | `--tracking-label` |
| `type-tag`     | body    | `--text-small`   | 700    | uppercase | `--tracking-tag`   |

Each sets `font-size` and `line-height` from its size token.

## base.css

`@layer base`, adapted from the supplied sample to these tokens:

- `html`: `background-color: var(--color-surface)`, `color: var(--color-ink)`, `font-family: var(--font-body)`, font smoothing.
- `body`: `font-size: var(--text-body)`, `line-height: var(--text-body--line-height)`.
- `h1` to `h6`: `font-family: var(--font-heading)`, `color: var(--color-ink)`, `text-wrap: balance`. No size or case, so markup picks a `type-*` role independent of heading level.
- `p`: `text-wrap: pretty`.
- `a`: `color: var(--color-link)`, `font-weight: 700`, underline, `text-decoration-thickness: 3px`, `text-underline-offset: 6px`; hover `color: var(--color-link-hover)`.
- `:focus-visible`: `outline: 3px solid var(--color-focus)`, `outline-offset: 4px`.
- `::selection`: `color: var(--color-on-selection)`, `background-color: var(--color-selection)`.
- `button`: pointer cursor, `not-allowed` when disabled.
- `summary`: no list marker.

Dropped from the sample: `--header-height` and `scroll-padding-top`, `'opsz' 96` (Archivo Black has no opsz axis), `::placeholder` colour and the navy focus ring (not on the board).

## Existing code touched

- `src/components/core/AppContainer/AppContainer.tsx`: the placeholder `h1` uses `text-3xl text-red-700`, which stop existing after the resets. Switch it to `type-display` so it doubles as the visual check.

## Verification

- `pnpm typecheck`, `pnpm lint`, `pnpm build`.
- Manual visual check on the dev server: both fonts load, colours match the board, type and spacing scale fluidly between 320 and 1440.
