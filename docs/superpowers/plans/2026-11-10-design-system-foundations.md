# Design system foundations implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Colour, spacing, typography, border, shadow and radius tokens plus base element styles for the initial Pixelhop site build.

**Architecture:** `src/styles/index.css` imports four modules: `primitives.css` (raw oklch palette, no utilities), `theme.css` (`@theme` semantic tokens), `type.css` (`@utility` text roles), `base.css` (`@layer base`). Fluid values use `utopia.clamp(min, max)`, resolved by `postcss-utopia` running after `@tailwindcss/postcss`.

**Tech Stack:** Next.js 16, Tailwind 4.3.3 (`@tailwindcss/postcss`), `postcss-utopia@1.1.0`, `next/font/google`.

**Spec:** `docs/superpowers/specs/2026-11-10-design-system-foundations-design.md` - every token name and value comes from it; copy them verbatim.

## Global constraints

- Utopia viewport 320 to 1440, set once as plugin defaults: `{ minWidth: 320, maxWidth: 1440 }`.
- All colours oklch, only in `primitives.css`; `theme.css` references `--palette-*` only.
- Each `initial` reset sits directly above its own group.
- Pin `postcss-utopia` to exact version `1.1.0` (repo pins exact versions).
- No automated tests this round. Verification is `pnpm typecheck`, `pnpm lint`, `pnpm build` and a manual visual check.
- Conventional commits. Commit message trailer:
  ```
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
  Claude-Session: https://claude.ai/code/session_01M6sEuEGCQW47kARqJoo9Dc
  ```
- Leave the unrelated unstaged `.vscode/*` deletions out of every commit (`git add` named files only).

## Review focus

- Plugin order: if `postcss-utopia` runs before `@tailwindcss/postcss`, `utopia.clamp(...)` ships to the browser as an invalid value and sizes silently fall back. Task 1 greps the build output for `utopia.`.
- Tailwind only emits theme variables that are used, so a token can look missing from the CSS when it is just unused. Task 2 greps for a token that the `AppContainer` heading uses.
- `--font-*: initial` must sit above `--font-heading` / `--font-body`, and the next/font variable classes must be on `<html>`, or headings fall back to `sans-serif`. Checked visually in Task 2.
- `--spacing: 0.25rem` must come after `--spacing-*: initial`, or `p-4` stops working. Step order in Task 1 Step 4 pins this; nothing uses a numeric utility yet, so the build can't prove it.
- Storybook imports `index.css` through Vite with the same PostCSS config; fonts will not load there (out of scope), but tokens must. Not checked this round.

---

### Task 1: Utopia pipeline, primitives and theme tokens

**Files:**

- Modify: `package.json` (add dependency via pnpm)
- Modify: `postcss.config.mjs`
- Modify: `src/styles/index.css`
- Create: `src/styles/primitives.css`
- Create: `src/styles/theme.css`
- Create: `src/styles/type.css` (empty placeholder for the import; filled in Task 2)
- Create: `src/styles/base.css` (empty placeholder for the import; filled in Task 2)

**Interfaces:**

- Produces: CSS custom properties and utilities named in the spec's `primitives.css` and `theme.css` sections (`--palette-*`, `--color-*`, `--font-heading`, `--font-body`, `--text-*` with `--line-height`, `--tracking-label`, `--tracking-tag`, `--spacing-*`, `--container-site`, `--container-content`, `--shadow-sm/md/lg`). `--font-heading` / `--font-body` reference `--font-archivo-black` / `--font-space-grotesk`, which Task 2 defines.

- [ ] **Step 1: Install the plugin**

Run: `pnpm add postcss-utopia@1.1.0`
Expected: `package.json` dependencies has `"postcss-utopia": "1.1.0"` (exact, no caret; fix by hand if pnpm adds one).

- [ ] **Step 2: Update `postcss.config.mjs`**

`plugins` object, in this order: `'@tailwindcss/postcss': {}`, then `'postcss-utopia': { minWidth: 320, maxWidth: 1440 }`.

- [ ] **Step 3: Write `primitives.css`**

Exact content is in the spec's `primitives.css` section, including the header comment.

- [ ] **Step 4: Write `theme.css`**

One `@theme { }` block, the spec's header comment above it. Groups in this order, each preceded by its reset: colour, fonts, text, tracking (no reset), spacing (`--spacing-*: initial;` then `--spacing: 0.25rem;` then the scale), layout (no reset), radius (reset only), shadows. Text line heights use `--text-<name>--line-height`.

- [ ] **Step 5: Rewrite `index.css`**

Exactly the five `@import` lines from the spec. Remove the `@layer theme, base, mui, components, utilities;` line and the old `@theme` block. Create empty `type.css` and `base.css` so the imports resolve.

- [ ] **Step 6: Verify the build**

Run: `pnpm typecheck && pnpm lint && pnpm build`
Expected: all pass.

Run: `grep -rl "utopia\." .next/static/css/ ; echo "exit $?"`
Expected: no file paths printed (`exit 1`).

- [ ] **Step 7: Commit**

```bash
git add package.json pnpm-lock.yaml postcss.config.mjs src/styles/index.css src/styles/primitives.css src/styles/theme.css src/styles/type.css src/styles/base.css
git commit -m "feat(styles): add utopia pipeline, palette primitives and theme tokens"
```

### Task 2: Fonts, type roles, base styles

**Files:**

- Modify: `src/styles/fonts.ts`
- Modify: `src/app/layout.tsx`
- Modify: `src/styles/type.css`
- Modify: `src/styles/base.css`
- Modify: `src/components/core/AppContainer/AppContainer.tsx`

**Interfaces:**

- Consumes: Task 1 tokens.
- Produces: `FONT_ARCHIVO_BLACK` and `FONT_SPACE_GROTESK` exports from `@styles/fonts`; utilities `type-display`, `type-h2`, `type-h3`, `type-body-lg`, `type-body`, `type-small`, `type-label`, `type-tag`.

- [ ] **Step 1: Replace fonts in `fonts.ts`**

Remove `FONT_NUNITO_SANS`. Add `FONT_ARCHIVO_BLACK` (`Archivo_Black`, weight `'400'`, variable `--font-archivo-black`) and `FONT_SPACE_GROTESK` (`Space_Grotesk`, weights `'400'`, `'500'`, `'700'`, variable `--font-space-grotesk`). Keep the existing `display: 'swap'`, `preload: true`, `subsets: ['latin']`.

- [ ] **Step 2: Apply font variables in `layout.tsx`**

`<html lang="en" className={...}>` with both fonts' `.variable` classes.

- [ ] **Step 3: Write `type.css`**

One `@utility` per row of the spec's `type.css` table. Each sets `font-family`, `font-size: var(--text-<token>)`, `line-height: var(--text-<token>--line-height)`, `font-weight`, and where listed `text-transform: uppercase` and `letter-spacing: var(--tracking-<name>)`.

- [ ] **Step 4: Write `base.css`**

One `@layer base { }` block implementing each bullet of the spec's `base.css` section, following the structure of the supplied sample (nesting for `:hover`, `:disabled`, `::-webkit-details-marker`). Omit everything listed under "Dropped from the sample".

- [ ] **Step 5: Update `AppContainer.tsx`**

Placeholder `h1` className becomes `type-display`.

- [ ] **Step 6: Verify the build**

Run: `pnpm typecheck && pnpm lint && pnpm build`
Expected: all pass.

Run: `grep -o -- "--text-display:clamp([^)]*)" .next/static/css/*.css`
Expected: one match, `clamp(` with rem and vw values (proves `type-display` resolved through utopia).

- [ ] **Step 7: Manual visual check**

Run: `pnpm dev`, open https://pixelhop.localhost.
Expected: Paper background, Ink text, "Hello world!" in Archivo Black caps. Resize 320 to 1440: heading grows from about 48px to 112px. DevTools: `html` has both `--font-archivo-black` and `--font-space-grotesk` set. Tab to a focusable element (or none present: skip) and see the 3px Blue outline.

- [ ] **Step 8: Commit**

```bash
git add src/styles/fonts.ts src/app/layout.tsx src/styles/type.css src/styles/base.css src/components/core/AppContainer/AppContainer.tsx
git commit -m "feat(styles): add fonts, type roles and base element styles"
```
