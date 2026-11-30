# Work page atomic layer Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the `TextHero` organism and the `CaseStudy` molecule that the `/work` page needs. Show both on `/foundations`.

**Architecture:** `TextHero` wraps `SectionLayout` and builds its own heading from the `SectionLayout` parts. `CaseStudy` is a compound molecule shaped like `ProjectCard`: a server root, context in `CaseStudyProvider.tsx` (`'use client'`), and parts in `components/`. The list is the existing `ProjectList` + `ProjectList.Items`. No modules, route or page definition.

**Tech Stack:** Next.js 16, React, TypeScript, Tailwind 4, `@lynstack/class-recipe` (`cva`/`sva` from `@libs/classRecipe/recipe`).

**Spec:** `docs/superpowers/specs/2026-11-30-work-page-atomic-design.md`

## Global Constraints

- Read `docs/agents/atomic-design.md`, `docs/agents/coding-standards.md` and `docs/agents/class-recipe.md` before writing code.
- No test files and no stories. Verify each task with `pnpm typecheck`, `pnpm lint` and a browser check of `/foundations` (`pnpm dev`, https://pixelhop.localhost/foundations) at 390px and 1440px against the [Work board](https://claude.ai/artifact/U1aHvG5GJgDdsit8VDUwtN#artboard-Work).
- Every component has `<Name>.variants.ts` exporting `<name>Variants` and `T<Name>Variants`, with a `variant` whose `primary` option is in `defaultVariants`.
- No `className` prop. Native props go through `TWithoutClassName<…>` or `TPolymorphicProps`. Use React's native prop types for `children`.
- No colours in a recipe's `base`. They go in `primary` and are repeated in every sibling option.
- Internal spacing only: no margin or layout width. Size with padding.
- Pass props by name. Spread `{...rest}` only onto the native element or wrapped component.
- Classes that never vary go inline in `className`.
- Molecules import atoms only.
- Conventional commits, each ending with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

No tests, so each risk is pinned by an example on `/foundations` in the task that owns it.

1. A long title or long single word at 390px must wrap inside the card or intro, with no horizontal page scroll (`min-w-0`, `wrap-break-word`). Pinned in tasks 1 and 2.
2. `TextHero` without `eyebrow` or `intro` must render no empty element and no gap. Pinned in task 1.
3. `CaseStudy` without a sticker, or with only one `Detail`, must keep its spacing (no leftover gap or rule). Pinned in task 2.
4. The `CaseStudy` card shadow (`shadow-lg`) must not be clipped inside `ProjectList.Items`. Pinned in task 2.
5. Focus ring on the pink background must be visible. `SectionLayout` `accentPink` already sets `--color-focus` to ink; check it by tabbing to a link inside the pink media or intro. Pinned in tasks 1 and 2.

---

### Task 1: `TextHero` organism

**Files:**

- Create: `src/components/_organisms/TextHero/TextHero.tsx`, `TextHero.variants.ts`, `index.ts`
- Modify: `src/app/foundations/page.tsx` (add a "Text hero" block after the Hero examples, around line 918)
- Modify: `docs/agents/features.md`, `docs/agents/atomic-design.md`

**Interfaces:**

- Consumes: `SectionLayout` and its parts `Eyebrow`, `Title`, `Intro`; `TSectionLayoutVariants` from `@organisms/SectionLayout`.
- Produces:

  ```ts
  export interface ITextHeroProps
    extends Pick<TSectionLayoutVariants, 'variant'>,
      TWithoutClassName<Omit<ComponentPropsWithoutRef<'section'>, 'title' | 'children'>> {
    eyebrow?: string;
    title: ReactNode;
    intro?: string;
  }
  export const TextHero: (props: ITextHeroProps) => JSX.Element;
  export const textHeroVariants; export type TTextHeroVariants;
  ```

- [ ] **Step 1: Write `textHeroVariants`** (`sva`). Slots: `root` (the bottom-aligned wrapping row: `flex flex-wrap items-end justify-between gap-space-l`), `heading` (`flex min-w-0 grow basis-140 flex-col items-start gap-space-m wrap-break-word`), `intro` (`grow-0 basis-105`). `variant: { primary: {} }`, the same no-colour pattern as `Container`. Colour comes from `SectionLayout`.

- [ ] **Step 2: Write `TextHero`.** Render `<SectionLayout {...rest} variant={variant} size={…}>`. Inside: `heading` holds `{eyebrow && <SectionLayout.Eyebrow>}` and `<SectionLayout.Title as="h1" size="display">{title}</SectionLayout.Title>`; then `{intro && <div className={intro}><SectionLayout.Intro>{intro}</SectionLayout.Intro></div>}`. Use `size="sm"` unless the browser check shows it is off from the board (104/96px desktop, 48/56px mobile) by more than one spacing step. If it is, add a `SectionLayout` `size` option named `lg` with the board's padding as spacing tokens, and use that.

- [ ] **Step 3: Add `/foundations` examples:**
  - `variant="accentPink"`, eyebrow "Work", title `<>Our <Highlight variant="secondary">work</Highlight></>`, intro "Websites for business owners launching their first site, rebranding, or replacing a dated one."
  - `variant="accentBlue"`, title "Only a title" (Review Focus 2).
  - `variant="onPrimary"`, eyebrow "About", title `<>No middlemen. <Highlight variant="secondary">No hand-offs.</Highlight></>`, intro of 2 sentences (Review Focus 1, highlight wraps across lines with `box-decoration-clone`).

- [ ] **Step 4: Update the docs.**
  - `features.md`: "Exactly one `h1` per page, from the Hero" → "from `Hero` or `TextHero`".
  - `atomic-design.md`: "Hero and CallToAction build their own heading" → "Hero, TextHero and CallToAction build their own heading".

- [ ] **Step 5: Verify.** Run `pnpm typecheck && pnpm lint`; expect no errors. Check `/foundations` at 1440px: intro sits bottom-right of the title. At 390px: the intro wraps below, there's no horizontal scroll, and the "Only a title" example has no empty gap. Tab focus is visible on pink.

- [ ] **Step 6: Commit** `feat(organisms): add TextHero`.

---

### Task 2: `CaseStudy` molecule

**Files:**

- Create in `src/components/_molecules/CaseStudy/`: `CaseStudy.tsx`, `CaseStudy.variants.ts`, `CaseStudyProvider.tsx`, `index.ts`
- Create in `.../CaseStudy/components/<Part>/<Part>.tsx` + `index.ts`: `Media`, `Sticker`, `Body`, `Content`, `Title`, `Description`, `Detail`
- Create: `src/app/foundations/CaseStudyShowcase.tsx` (`'use client'`, like `ProjectCardShowcase.tsx`)
- Modify: `src/app/foundations/page.tsx` (render `CaseStudyShowcase` after the project card showcase)
- Modify: `docs/agents/atomic-design.md`

**Interfaces:**

- Consumes: atoms `Card`, `BrowserFrame`, `Heading`, `Tag`, `Sticker`; `createContext` from `@utilities/createContext`; `ProjectList` (showcase only).
- Produces:

  ```ts
  export type TCaseStudyProps<C extends ElementType = 'div'> = TPolymorphicProps<C, TCaseStudyVariants>;
  export const CaseStudy; // .Media .Sticker .Body .Content .Tag .Title .Description .Detail
  export type TCaseStudyMediaProps, TCaseStudyStickerProps, TCaseStudyBodyProps,
    TCaseStudyContentProps, TCaseStudyDescriptionProps = TWithoutClassName<ComponentPropsWithoutRef<'div' | 'p'>>;
  export interface ICaseStudyTitleProps  extends TWithoutClassName<Omit<ComponentPropsWithoutRef<'h2'>, 'color'>> { headingAs?: 'h2' | 'h3' } // default 'h2'
  export interface ICaseStudyDetailProps extends TWithoutClassName<ComponentPropsWithoutRef<'div'>> { title: string }
  ```

- [ ] **Step 1: Write `caseStudyVariants`** (`sva`). Slots and base:
  - `root`: `flex grow flex-wrap` (built as a `md` grid first; changed to the board's flex layout, see spec)
  - `media`: `flex min-w-0 items-center justify-center p-space-m md:p-space-l`
  - `frame`: `min-w-0 grow shadow-lg`
  - `screen`: `relative aspect-16/10 overflow-hidden`
  - `body`: `flex min-w-0 grow basis-90 flex-col gap-space-l p-space-m wrap-anywhere md:p-space-l`, edges as an ink `box-shadow` in each `variant` option
  - `content`: `flex min-w-0 flex-col items-start gap-space-s wrap-break-word`
  - `description`: `type-body-lg`
  - `detail`: `flex flex-col gap-space-2xs border-t-3 pt-space-s`
  - `detailText`: `type-body`
  - `sticker`: `absolute top-3.5 left-3.5 z-10`

  `variant`:
  - `primary`: `media: bg-ink`, `frame: shadow-primary`
  - `accentPink`: `media: bg-accent-pink`, `frame: shadow-ink`

  Both options also carry `body: border-ink`, `description: text-ink`, `detail: border-ink`, `detailText: text-ink`.

- [ ] **Step 2: Write `CaseStudyProvider.tsx`**, the same as `ProjectCardProvider.tsx`: `createContext<{ variants: Required<TCaseStudyVariants> }>('CaseStudy')`.

- [ ] **Step 3: Write `CaseStudy` root.** It's polymorphic, default `div`. It wraps children in the provider and renders `<Card {...rest} as={Component} size="lg" isFullBleed={true}>` (no `isInteractive`) with `<article className={root}>`.

- [ ] **Step 4: Write the parts**, each `'use client'`, reading context with `useCaseStudyContext('CaseStudy.<Part>')`, the same as the `ProjectCard` parts:
  - `Media`: the `media` › `frame` › `BrowserFrame hasUrlBar hasShadow={false}` › `screen` nesting from `ProjectCard.Media`.
  - `Sticker`: the `sticker` wrapper around the `Sticker` atom (default yellow).
  - `Body`, `Content` and `Description`: their slot class only.
  - `Title`: `Heading as={headingAs} size="h2"`.
  - `Detail`: `<div className={detail}>`, then `<Heading as="h3" size="h3">{title}</Heading>`, then `<p className={detailText}>{children}</p>`.
  - `CaseStudy.Tag = Tag`.

- [ ] **Step 5: Write `CaseStudyShowcase`** with these examples:
  - The board case: `ProjectList` (`variant="primary"`, no header) › `ProjectList.Items` with 2 items, each rendered as `<CaseStudy variant="accentPink">`. Media uses `placeholder.svg` via `Image fill sizes="(min-width: 48rem) 63vw, 100vw" unoptimized`. Add Sticker "Launching soon", Tag "Web design", Title "Speech Hoppy", Description, and Details "The brief" and "What we did". (Review Focus 4)
  - `variant="primary"`, no sticker, one Detail (Review Focus 3).
  - Long title "Supercalifragilisticexpialidocious Studios" with a 3-sentence description (Review Focus 1).

- [ ] **Step 6: Update `atomic-design.md`.** Add after the `QuoteBlock` sentence: "`CaseStudy` is too: a non-link project write-up whose `Detail` parts go inside `CaseStudy.Body` after `CaseStudy.Content`."

- [ ] **Step 7: Verify.**
  - Run `pnpm typecheck && pnpm lint && pnpm build`; expect all to pass.
  - At 1440px, `/foundations` matches the board: media about 63% wide, a pink panel with the browser frame and ink shadow, the sticker tilted top-left, and Details with top rules. There's no hover lift.
  - At 390px everything stacks, with no horizontal scroll and no clipped shadow.
  - Headings in the accessibility tree are `h2` › `h3`.

- [ ] **Step 8: Commit** `feat(molecules): add CaseStudy`.
