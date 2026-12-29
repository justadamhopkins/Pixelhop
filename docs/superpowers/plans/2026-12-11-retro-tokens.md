# Retro v2 tokens implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the v2 retro token system (primitives and semantic tokens, `retro-` prefixed) alongside the untouched, deprecated v1 tokens.

**Architecture:** Three new CSS files imported after the v1 files in `src/styles/index.css`: plain-custom-property primitives, a `@theme` semantic layer, and `type-retro-*` utilities. Archivo variable joins the existing `next/font` setup. v1 files only gain a deprecation comment.

**Tech stack:** Tailwind 4 (`@theme`, `@utility`), `postcss-utopia` (320 to 1440), `next/font/google`.

**Spec:** `docs/superpowers/specs/2026-12-11-retro-tokens-design.md`

**Update:** after tasks 1 to 3, the three retro files were split into `src/styles/retro/primitives/` and `src/styles/retro/semantic/` (colour, typography, spacing, border, motion), with non-colour primitives added for the semantic tokens to reference. The spec's Files section has the layout. Token and utility names are unchanged. Task 2 below records the original three-file build.

## Global constraints

- Every retro token name contains `retro-`. No v1 token, utility or value changes.
- Every colour value is `oklch()` with the hex in a comment. No hex, rgb or rgba values in the retro files.
- Fluid values use `utopia.clamp(min, max)` (plugin defaults 320 to 1440). Fixed sizes in rem.
- No font width axis. No shadows.
- No tests or Storybook in this repo (verification is a scratch script, not committed).
- No extraneous comments; sentence-case comment text; no em dashes.

## Review focus

1. v1 output changes: a retro `@theme` block or font change alters compiled v1 CSS. Checked manually by the user.
2. `utopia.clamp` left uncompiled in output (plugin order). Task 2 script asserts no `utopia.` in output.
3. Retro namespace leaks into v1: e.g. `--spacing-retro-s` never makes `p-space-s` change. Task 2 script asserts `p-space-s` still compiles to `--spacing-space-s`.
4. Archivo loads with the `wdth` axis by accident. Task 1 passes no `axes` option.
5. Hex sneaks into retro files. Task 2 greps for `#` and `rgb`.

---

### Task 1: Archivo variable font

**Files:**

- Modify: `src/styles/fonts.ts`
- Modify: `src/app/layout.tsx:8,19`

**Interfaces:**

- Produces: CSS variable `--font-archivo` on `<html>`, used by Task 2's `--font-retro-display` and `--font-retro-text`.

- [ ] **Step 1: Add `FONT_ARCHIVO` to `src/styles/fonts.ts`**

`Archivo({ display: 'swap', preload: true, variable: '--font-archivo', subsets: ['latin'] })`. No `weight` (defaults to variable, 100 to 900) and no `axes` (so `wdth` is not loaded).

- [ ] **Step 2: Add `FONT_ARCHIVO.variable` to the `<html>` className in `src/app/layout.tsx`, after the two v1 variables.**

- [ ] **Step 3: Verify**

Run: `pnpm typecheck && pnpm lint`
Expected: both pass.

- [ ] **Step 4: Commit**

```bash
git add src/styles/fonts.ts src/app/layout.tsx
git commit -m "feat: load archivo variable font for retro tokens"
```

### Task 2: Retro token files

**Files:**

- Create: `src/styles/retro-primitives.css`, `src/styles/retro-theme.css`, `src/styles/retro-type.css`
- Modify: `src/styles/index.css` (import the three after `type.css`, before `base.css`)
- Modify: top of `src/styles/primitives.css`, `theme.css`, `type.css` (deprecation comment only)
- Scratch (not committed): `/private/tmp/claude-501/s/704349502672/scratchpad/verify-retro.mjs`

**Interfaces:**

- Consumes: `--font-archivo` (Task 1).
- Produces: utilities `bg-retro-*`, `text-retro-*`, `p-retro-*`, `rounded-retro-*`, `ease-retro-spring`, `font-retro-display`, `font-retro-text`, `type-retro-*`, `border-retro`, `border-retro-fine`, `focus-ring-retro`, `focus-ring-retro-on-ink`, `duration-retro-fast|base|slow`; plain properties `--retro-focus-width`, `--retro-focus-offset` back the focus-ring utilities.

- [ ] **Step 1: Write the verification script**

Compiles a virtual entry with PostCSS using the project's plugins, forcing the retro classes with `@source inline`, then asserts:

```js
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import tailwind from '@tailwindcss/postcss';
import postcss from 'postcss';
import utopia from 'postcss-utopia';

const root = '/Users/adamhopkins/orca/workspaces/Pixelhop/design-tokens';
const classes =
  'bg-retro-surface bg-retro-scrim text-retro-ink p-retro-s p-retro-section p-space-s rounded-retro-panel ease-retro-spring font-retro-display type-retro-display-xl type-retro-body type-retro-tag';
const input = `@import './index.css';\n@source inline("${classes}");`;
const { css } = await postcss([
  tailwind({ base: root }),
  utopia({ minWidth: 320, maxWidth: 1440 }),
]).process(input, { from: `${root}/src/styles/__verify.css` });

assert.match(css, /--palette-retro-cream:\s*oklch\(0\.9203 0\.0416 83\.87\)/);
assert.match(css, /--palette-retro-ink:\s*oklch\(0\.1913 0 0\)/);
for (const c of classes.split(' '))
  assert.ok(css.includes(`.${c}`), `missing .${c}`);
assert.match(css, /\.p-space-s\s*\{[^}]*--spacing-space-s/);
assert.match(css, /--spacing-retro-s:\s*1rem/);
assert.match(css, /--text-retro-body:\s*1\.0625rem/);
assert.match(css, /--text-retro-display-xl:\s*clamp\(/);
assert.ok(!css.includes('utopia.'), 'uncompiled utopia.clamp');
for (const f of ['retro-primitives', 'retro-theme', 'retro-type']) {
  const src = readFileSync(`${root}/src/styles/${f}.css`, 'utf8').replace(
    /\/\*[\s\S]*?\*\//g,
    '',
  );
  assert.ok(!/#[0-9a-f]{3,8}\b|rgba?\(/i.test(src), `non-oklch colour in ${f}`);
}
console.log('retro tokens ok');
```

- [ ] **Step 2: Run it to confirm it fails**

Run: `node /private/tmp/claude-501/s/704349502672/scratchpad/verify-retro.mjs` from the repo root.
Expected: FAIL on `--palette-retro-cream` (or a file-not-found for `retro-primitives.css`).

- [ ] **Step 3: `src/styles/retro-primitives.css`**

Same shape as `primitives.css` (`@layer theme { :root { ... } }`, short header comment):

| Token                    | Value                         | Hex comment |
| ------------------------ | ----------------------------- | ----------- |
| `--palette-retro-cream`  | `oklch(0.9203 0.0416 83.87)`  | `#F2E3C6`   |
| `--palette-retro-ink`    | `oklch(0.1913 0 0)`           | `#141414`   |
| `--palette-retro-yellow` | `oklch(0.8368 0.1438 85.98)`  | `#F3C24B`   |
| `--palette-retro-pink`   | `oklch(0.7577 0.12 359.37)`   | `#EE8FAE`   |
| `--palette-retro-green`  | `oklch(0.677 0.0812 177.69)`  | `#5BA897`   |
| `--palette-retro-blue`   | `oklch(0.6643 0.1081 271.78)` | `#7C8FD6`   |
| `--palette-retro-orange` | `oklch(0.6972 0.1615 49.09)`  | `#EB7A33`   |

- [ ] **Step 4: `src/styles/retro-theme.css`**

One `@theme` block, no `initial` resets (v1 already cleared the namespaces). Values from the spec:

- Colours `--color-retro-*`: `surface` cream, `ink` ink, `on-ink` cream, `primary` yellow, `accent-yellow|pink|green|blue|orange`, `highlight` pink, `selection` pink, `on-selection` ink, `error` orange, `on-error` ink, `focus` ink, `focus-on-ink` cream, `scrim` `color-mix(in oklab, var(--palette-retro-ink) 60%, transparent)`. All via `var(--palette-retro-*)`.
- Fonts: `--font-retro-display` and `--font-retro-text`, both `var(--font-archivo), sans-serif`.
- Text sizes `--text-retro-*` (sizes only; line height, tracking, weight live in `retro-type.css`): display-xl `utopia.clamp(48, 120)`, display-l `(48, 104)`, display-m `(40, 88)`, display-s `(40, 72)`, title-l `(34, 48)`, title-m `(24, 34)`, title-s `(22, 28)`, body-xl `(22, 30)`, body-l `(18, 21)`; body `1.0625rem`, small `0.9375rem`, label-m `0.9375rem`, label-s `0.875rem`, tag `0.8125rem`.
- Spacing `--spacing-retro-*`: 3xs `0.25rem`, 2xs `0.5rem`, xs `0.75rem`, s `1rem`, m `1.25rem`, l `1.5rem`, xl `2rem`, 2xl `2.5rem`, 3xl `3.5rem`; section `utopia.clamp(72, 128)`, head `utopia.clamp(32, 56)`, gutter `utopia.clamp(20, 56)`.
- Radius `--radius-retro-*`: pill `999px`, panel `28px`, panel-inner `25px`, card `18px`, frame `14px`, inner `10px`, round `50%`.
- `--ease-retro-spring: cubic-bezier(0.2, 0.9, 0.3, 1.4)`.

Stroke and durations go in `@theme` as `--border-width-retro: 3px`, `--border-width-retro-fine: 2px`, `--transition-duration-retro-fast: 150ms`, `--transition-duration-retro-base: 200ms`, `--transition-duration-retro-slow: 250ms`. `--retro-focus-width: 3px` and `--retro-focus-offset: 3px` stay plain properties in `@layer theme { :root { ... } }`, read only by the `focus-ring-retro` and `focus-ring-retro-on-ink` combination utilities.

- [ ] **Step 5: `src/styles/retro-type.css`**

One `@utility type-retro-<role>` per role, same shape as `type.css` (`font-family`, `font-size: var(--text-retro-<role>)`, `line-height`, `letter-spacing`, `font-weight`, `text-transform`):

| Role       | Family  | lh   | Tracking | Weight | Upper |
| ---------- | ------- | ---- | -------- | ------ | ----- |
| display-xl | display | 0.8  | -0.04em  | 900    | yes   |
| display-l  | display | 0.85 | -0.035em | 900    | yes   |
| display-m  | display | 0.88 | -0.03em  | 900    | yes   |
| display-s  | display | 0.9  | -0.035em | 900    | yes   |
| title-l    | display | 0.9  | -0.02em  | 900    | yes   |
| title-m    | display | 1    | -0.01em  | 900    | yes   |
| title-s    | display | 0.95 | -0.02em  | 900    | yes   |
| body-xl    | text    | 1.3  |          | 700    |       |
| body-l     | text    | 1.45 |          | 400    |       |
| body       | text    | 1.5  |          | 400    |       |
| small      | text    | 1.45 |          | 600    |       |
| label-m    | text    | 1    |          | 800    | yes   |
| label-s    | text    | 1    |          | 700    | yes   |
| tag        | text    | 1.5  |          | 800    | yes   |

- [ ] **Step 6: Imports and deprecation**

`index.css`: add `@import './retro-primitives.css';`, `./retro-theme.css`, `./retro-type.css` after `./type.css`.
Top of `primitives.css`, `theme.css`, `type.css`: `/* @deprecated v1 tokens. Use the retro-* files; delete this file once components move to retro tokens. */`

- [ ] **Step 7: Run the script**

Run: `node /private/tmp/claude-501/s/704349502672/scratchpad/verify-retro.mjs`
Expected: `retro tokens ok`.

- [ ] **Step 8: Commit**

```bash
git add src/styles
git commit -m "feat: add retro v2 primitive and semantic tokens"
```

### Task 3: Whole-project checks

**Files:** none changed.

- [ ] **Step 1: Run project checks**

Run: `pnpm typecheck && pnpm lint && pnpm test`
Expected: all pass (`pnpm test` passes with no tests if the repo has none; report its actual output).

CSS comparison against v1 is done manually by the user.
