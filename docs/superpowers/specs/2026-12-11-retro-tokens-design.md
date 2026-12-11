# Retro v2 design tokens

## Intent

The v2 retro design is final (canvas `dabb42b3`, boards Colours, Typography, Spacing, Foundations; `DESIGN.md` already mirrors it). Set up its token system, primitive and semantic layers, so components can be rebuilt against it in later sessions. No components in this work.

## Goals

- Every v2 value available as a token: colour, type, spacing, radius, stroke, motion, scrim, focus.
- v1 tokens stay exactly as they are, marked deprecated, so the existing 52 files keep working.
- Clean names once v1 is gone, through one find-and-replace of `retro-`.

## Non-goals

- Building, migrating or restyling components, or the /foundations showcase.
- Page grain layer, icons, layout grids (component/page concerns).
- Changing v1 values.

## Anti-goals

- Any visual change to the current site.
- A font width axis (dropped: display is Archivo 900 at normal width).

## Approaches

1. Temporary `retro-` prefix on all v2 tokens. Picked. No clashes, v1 untouched, one rename later.
2. Permanent names chosen to avoid v1. Rejected: awkward names forever.
3. v2 takes clean names, v1 renamed to `*-legacy`. Rejected: edits about 52 component files.

## Decisions

### Files

- New: `src/styles/retro/`, split by layer and category. `retro/index.css` imports every file and is imported in `index.css` after the v1 files.
  - `primitives/`: `colour`, `typography`, `spacing`, `border`, `motion`. Raw values as plain custom properties, no utilities. Colours keep `--palette-retro-*`. The rest are named by value: `--retro-family-archivo`, `--retro-size-13|14|15|17`, `--retro-space-4` to `-56`, `--retro-width-2|3`, `--retro-radius-10|14|18|25|28|full|circle`, `--retro-duration-150|200|250`, `--retro-curve-spring|out`.
  - `semantic/`: the same five categories. `@theme` tokens and the plain `--retro-*` properties, pointing at primitives. Fluid values (Utopia text, section, head, gutter) live only here. `semantic/typography.css` also holds the `type-retro-*` utilities.
- v1 `primitives.css`, `theme.css`, `type.css` get a deprecation comment at the top. Nothing else changes in them.
- Removing v1 later: delete the three v1 files, drop the `retro-` token prefix.

### Primitives (plain custom properties, no utilities)

`--palette-retro-cream #F2E3C6`, `-ink #141414`, `-yellow #F3C24B`, `-pink #EE8FAE`, `-green #5BA897`, `-blue #7C8FD6`, `-orange #EB7A33`. Every colour value is written as `oklch()`, with the original hex in a comment, matching v1. No hex, rgb or rgba values anywhere in the retro files.

### Semantic colours (`@theme`, `--color-retro-*`)

- `surface` cream, `ink` ink, `on-ink` cream
- `primary` yellow (main action)
- `accent-yellow`, `accent-pink`, `accent-green`, `accent-blue`, `accent-orange` (colour fields)
- `highlight` pink, `selection` pink, `on-selection` ink
- `error` orange
- `focus` ink, `focus-on-ink` cream
- `scrim` ink at 60%, as `color-mix(in oklab, var(--palette-retro-ink) 60%, transparent)` like v1's placeholder (the canvas's `rgba(20, 20, 20, .6)`)
- `on-error` ink: accents fail contrast as text on cream (1.3 to 2.5:1), so they are fills under ink text
- `:root` sets `color-scheme: light`; under `forced-colors: active` focus and selection map to `Highlight`/`HighlightText` and scrim to `Canvas`

### Fonts

- Archivo variable from `next/font/google` (weights 400 to 900, normal width), new CSS variable. `fonts.ts` gains it; Archivo Black and Space Grotesk stay for v1.
- `--font-retro-display` and `--font-retro-text`, both Archivo.

### Type (`--text-retro-*` plus `type-retro-*` utilities)

Fluid steps keep the canvas min and max, Utopia (320 to 1440) interpolates:

| Role       | Size                  | lh   | Tracking | Weight    |
| ---------- | --------------------- | ---- | -------- | --------- |
| display-xl | utopia.clamp(48, 120) | 0.8  | -0.04em  | 900 upper |
| display-l  | utopia.clamp(48, 104) | 0.85 | -0.035em | 900 upper |
| display-m  | utopia.clamp(40, 88)  | 0.88 | -0.03em  | 900 upper |
| display-s  | utopia.clamp(40, 72)  | 0.9  | -0.035em | 900 upper |
| title-l    | utopia.clamp(34, 48)  | 0.9  | -0.02em  | 900 upper |
| title-m    | utopia.clamp(24, 34)  | 1    | -0.01em  | 900 upper |
| title-s    | utopia.clamp(22, 28)  | 0.95 | -0.02em  | 900 upper |
| body-xl    | utopia.clamp(22, 30)  | 1.3  |          | 700       |
| body-l     | utopia.clamp(18, 21)  | 1.45 |          | 400       |

Fixed: body 17px lh 1.5 400; small 15px lh 1.45 600; label-m 15px lh 1 800 upper; label-s 14px lh 1 700 upper; tag 13px lh 1.5 800 upper. Fixed sizes in rem.

### Spacing (`--spacing-retro-*`)

- Fixed: 3xs 4, 2xs 8, xs 12, s 16, m 20, l 24, xl 32, 2xl 40, 3xl 56 (rem).
- Fluid, page level only: section utopia.clamp(72, 128), head utopia.clamp(32, 56), gutter utopia.clamp(20, 56).

### Radius (`--radius-retro-*`)

pill 999px, panel 28px, panel-inner 25px, card 18px, frame 14px, inner 10px, round 50%.

### Stroke, motion

- Stroke 3px, fine 2px; focus ring 3px, offset 3px.
- Ease spring `cubic-bezier(.2, .9, .3, 1.4)`; durations fast 150ms, base 200ms, slow 250ms. Under reduced motion the spring swaps to `cubic-bezier(.2, .9, .3, 1)` (no overshoot); durations stay so colour transitions keep working.
- Each lands in a Tailwind 4 theme namespace if one exists (for example `--ease-retro-spring`), otherwise as a plain `--retro-*` custom property. Builder verifies against Tailwind 4 docs.

### Shadows

None. v2 is flat.

## Calls made without asking (check these)

- Accent colours keep the v1 `accent-*` naming pattern.
- Breakpoints stay Tailwind defaults (prior agreement); v2's 640 / 980 is not added as tokens.
- Container max width stays the v1 `--container-site` (1440, same as v2).
- File split as above, so v1 deletion is a file delete.

## Left to the builder

- Exact oklch conversions.
- Single-value tokens use Tailwind namespaces in `@theme`: stroke as `--border-width-retro|retro-fine` (`border-retro`, `border-retro-fine`), durations as `--transition-duration-retro-fast|base|slow` (`duration-retro-*`). `@utility` is only for combinations: `focus-ring-retro` and `focus-ring-retro-on-ink` bundle width, colour and offset from plain `--retro-focus-width|offset`. Components use classes, never inline `(--var)` values.
- Wiring the new font variable on `<html>` alongside the v1 ones.
- Verify with `pnpm typecheck`, `pnpm lint`, `pnpm test`, and a build that the generated CSS contains the retro utilities and v1 output is unchanged.
