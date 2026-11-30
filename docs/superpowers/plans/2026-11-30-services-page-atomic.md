# Services Page Atomic Layer Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the atoms, molecules and organisms the `/services` page needs: an ink process step, a stacked service list and a two-panel service card.

**Architecture:** Two variant extensions (`Card`, `ProcessStep` gain `accentInk`), one new layout axis (`ServiceGrid` `layout`), one new non-compound molecule (`ServiceDetail`) modelled on `CaseStudy`. Each is shown on `/foundations`. Modules, page definition and route come in a later round.

**Tech Stack:** Next.js 16, React, TypeScript, Tailwind 4, `@lynstack/class-recipe` (`cva`/`sva` via `@libs/classRecipe/recipe`).

**Spec:** `docs/superpowers/specs/2026-11-30-services-page-atomic-design.md`

## Global Constraints

- No test files in this repo. Verify with `pnpm typecheck`, `pnpm lint`, `pnpm build` and a browser check of `/foundations` (`pnpm dev` → https://pixelhop.localhost/foundations).
- Components never accept `className`; native props via `TWithoutClassName<ComponentPropsWithoutRef<…>>` from `@typings/utils`.
- Styles live in `<Name>.variants.ts`, exporting `<name>Variants` and `T<Name>Variants` (`VariantsOf`). `variant` is colour only, default `primary`.
- Child variants are derived with module-level `as const satisfies Record<…>` maps, not ternaries.
- Classes that never vary go inline in `className`, not a recipe — except where a recipe already holds the slot.
- Components set internal spacing only. Size with padding, never fixed `w-*`/`h-*`.
- Conventional commits; scope by level, e.g. `feat(atoms): …`. End each commit message with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. **Ink step contrast.** Heading, body text and the optional `detail` line must all be light (`text-surface`) on the ink card; the number tile stays yellow with ink text. Check with and without `detail` (Task 1, Step 4).
2. **Home page unchanged.** `ServiceGrid` with no `layout` must render exactly the current 2-column grid; `ProcessStep` `primary`/`accentYellow` unchanged. Check `/` visually (Tasks 1 and 3).
3. **Divider in both states.** `ServiceDetail` at ≥1024px shows one vertical 3px line; at 390px one horizontal 3px line; never a 6px edge on the card's outer border (Task 2, Step 5).
4. **Long content.** A long title (e.g. "Branding and rebrands for growing businesses") and long text must wrap inside the panels with no horizontal scroll at 390px (Task 2, Step 4).
5. **Shadow clipping.** The 10px `lg` shadow on the last stacked `ServiceDetail` must not be cut off by the list (Task 3, Step 3).

---

### Task 1: `accentInk` on `Card` and `ProcessStep`

**Files:**

- Modify: `src/components/_atoms/Card/Card.variants.ts`
- Modify: `src/components/_molecules/ProcessStep/ProcessStep.variants.ts`
- Modify: `src/components/_molecules/ProcessStep/ProcessStep.tsx`
- Modify: `src/app/foundations/page.tsx` (ProcessStep examples, ~line 769)

**Interfaces:**

- Produces: `TCardVariants['variant']` and `TProcessStepVariants['variant']` include `'accentInk'`. `ProcessStepList` items accept `variant: 'accentInk'` with no change to the organism.

- [ ] **Step 1: `Card` option.** In `cardVariants.variants.variant` add `accentInk: 'border-ink bg-ink text-surface shadow-ink'`.

- [ ] **Step 2: `ProcessStep` recipe.** In `processStepVariants.variants.variant` add `accentInk: { text: 'text-surface', detail: 'border-surface text-surface' }`.

- [ ] **Step 3: `ProcessStep` maps.** In `ProcessStep.tsx`:
  - `tileVariantMap` gains `accentInk: 'primary'`.
  - New module-level `headingVariantMap = { primary: 'primary', accentYellow: 'primary', accentInk: 'onInk' } as const satisfies Record<NonNullable<TProcessStepVariants['variant']>, THeadingVariants['variant']>` (import `THeadingVariants` from `@atoms/Heading`; if not exported there, from `@atoms/Heading/Heading.variants`).
  - Pass `variant={headingVariantMap[variant]}` to `Heading`.

- [ ] **Step 4: `/foundations` examples.** Next to the existing `ProcessStep` examples add two `accentInk` steps: `number="04" title="Launch"` with text "Your new site goes live.", one without `detail` and one with `detail="Usually within a week."`. Add a `ProcessStepList` example whose last item is `accentInk` (4 items: Chat, Design, Build, Launch, copy from the spec's design).

- [ ] **Step 5: Verify.** `pnpm typecheck && pnpm lint` → no errors. Browser, `/foundations`: ink card, cream heading and text, yellow `04` tile, detail border light. `/`: How we work section looks as before (last step yellow).

- [ ] **Step 6: Commit** `feat(molecules): add an ink process step` (stage the three component files and the foundations page).

---

### Task 2: `ServiceDetail` molecule

**Files:**

- Create: `src/components/_molecules/ServiceDetail/ServiceDetail.tsx`
- Create: `src/components/_molecules/ServiceDetail/ServiceDetail.variants.ts`
- Create: `src/components/_molecules/ServiceDetail/index.ts`
- Create: `src/app/foundations/ServiceDetailShowcase.tsx`, rendered on `/foundations` next to `CaseStudyShowcase`
- Modify: `docs/agents/atomic-design.md` only if it lists molecules by name (it doesn't today; skip otherwise)

**Interfaces:**

- Consumes: `Card` (`size="lg"`, `isFullBleed`), `Heading`.
- Produces:

  ```ts
  export interface IServiceDetailProps
    extends
      TServiceDetailVariants,
      TWithoutClassName<Omit<ComponentPropsWithoutRef<'article'>, 'title'>> {
    title: string;
  }
  export const ServiceDetail: (props: IServiceDetailProps) => JSX.Element;
  ```

  `index.ts` exports `ServiceDetail`, `IServiceDetailProps`, `TServiceDetailVariants`.

- [ ] **Step 1: Recipe** (`sva`). Slots `root`, `title`, `body`, `text`:
  - base `root`: `flex grow flex-wrap`
  - base `title`: `flex min-w-0 grow-10 basis-85 flex-col p-space-m wrap-anywhere md:p-space-l`
  - base `body`: `flex min-w-0 grow-16 basis-105 flex-col p-space-m wrap-anywhere md:p-space-l`
  - base `text`: `type-body-lg`
  - `variant.primary`: `body: 'shadow-[-3px_0_0_var(--color-ink),0_-3px_0_var(--color-ink)]'`, `text: 'text-ink'`. Put this comment above the shadow class: `// Shadow, not border: panels wrap on card width, and the hidden edge merges with the card border.`
  - `defaultVariants: { variant: 'primary' }`.

- [ ] **Step 2: Component.** `<Card {...rest} as="article" size="lg" isFullBleed={true}>` (no `isInteractive`), then `<div className={root}>` holding `<div className={title}><Heading as="h3" size="h3">{title}</Heading></div>` and `<div className={body}><p className={text}>{children}</p></div>`. Name the `title` slot class variable so it doesn't shadow the `title` prop (e.g. `classNames.title`).

- [ ] **Step 3: Check `Card` + `as="article"`.** `Card` is polymorphic; confirm `id` and `aria-*` from `rest` reach the `article` (inspect DOM in Step 5).

- [ ] **Step 4: Showcase.** In `ServiceDetailShowcase`, a column of four `ServiceDetail`s (`id`s `design`, `development`, `branding`, `care`; titles and text from the spec's design table: "Website design" / "A custom design shaped around your business.", "Website development" / "Fast, solid sites built with AI-native tools.", "Branding and rebrands" / "A new look, or a fresh one, that fits your business.", "Care and updates" / "We keep your site up to date after launch."). Add one standalone example with a long title ("Branding and rebrands for growing businesses") and two-sentence text.

- [ ] **Step 5: Verify.** `pnpm typecheck && pnpm lint && pnpm build` → no errors. Browser `/foundations`:
  - 1440px: title left, text right, one 3px vertical divider, 10px shadow.
  - 390px: panels stacked, one 3px horizontal divider, no 6px edges, no horizontal scroll, long title wraps.
  - DOM: `<article id="design">` with an `h3`.

- [ ] **Step 6: Commit** `feat(molecules): add ServiceDetail`.

---

### Task 3: `ServiceGrid` `layout` axis

**Files:**

- Create: `src/components/_organisms/ServiceGrid/ServiceGrid.variants.ts`
- Modify: `src/components/_organisms/ServiceGrid/ServiceGrid.tsx`
- Modify: `src/components/_organisms/ServiceGrid/index.ts` (export `TServiceGridVariants`)
- Modify: `src/app/foundations/ServiceGridShowcase.tsx`

**Interfaces:**

- Consumes: `ServiceDetail` from Task 2 (showcase only).
- Produces: `serviceGridVariants` (`cva`), `TServiceGridVariants = { layout?: 'grid' | 'stack' }`. `IServiceGridProps<T>` extends `TServiceGridVariants`. Default `layout: 'grid'`.

- [ ] **Step 1: Recipe.** `cva` with base `grid grid-cols-1 gap-space-m` and `layout`: `grid: 'pr-1.5 pb-1.5 sm:grid-cols-2'`, `stack: 'pr-2.5 pb-2.5'`. `defaultVariants: { layout: 'grid' }`. No `variant` axis (colour comes from `SectionLayout`). Design row gap is 32px: if `gap-space-m` is more than one step off at 1440px, use the closest `gap-space-*` token for `stack` only.

- [ ] **Step 2: Component.** Destructure `layout`, apply `className={serviceGridVariants({ layout })}` to the `ul`. Export the type from `index.ts`.

- [ ] **Step 3: Showcase.** Add a `layout="stack"` example to `ServiceGridShowcase` rendering the four `ServiceDetail`s from Task 2 (`ServiceGrid` takes a `render`, so `render={({ item }) => <ServiceDetail id={item.id} title={item.title}>{item.text}</ServiceDetail>}`). Check the last item's shadow isn't clipped.

- [ ] **Step 4: Verify.** `pnpm typecheck && pnpm lint`. `/` Services section is unchanged (2 columns from `sm`). `/foundations` stack example is one column at all widths.

- [ ] **Step 5: Commit** `feat(organisms): add a stack layout to ServiceGrid`.
