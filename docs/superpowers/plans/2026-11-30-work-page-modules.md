# Work Page Modules Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship `/work` (pink text hero, Speech Hoppy case study, ink CTA) on the existing atomic layer.

**Architecture:** Same flow as Home: `src/app/work/page.tsx` → `WorkTemplate` → `WORK_PAGE` definition → `ModuleRenderer` → three new feature modules (`TextHeroModule`, `CaseStudiesModule`, `CallToActionModule`). `HighlightTitle` gains a `variant` so the hero can use the paper highlight.

**Tech Stack:** Next.js 16 (App Router, server components), TypeScript, Tailwind 4, `@lynstack/class-recipe`, pnpm.

**Spec:** `docs/superpowers/specs/2026-11-30-work-page-modules-design.md`

## Global Constraints

- No test files in this repo. Each task's "test" is `pnpm typecheck` + `pnpm lint`; the last task adds `pnpm build` and a browser check.
- Read `docs/agents/features.md` and copy the shape of `HeroModule`, `FeaturedWorkModule` and `definitions/home/` exactly.
- No `'use client'` under `src/features`. Every module is a server component.
- Module data types are `type`, `T`-prefixed, never derived from component props. Feature component props are `I<Name>` (no `Props` suffix).
- Page definitions hold content only: no JSX, functions or variant names. Modules set every variant.
- Props passed by name. `ModuleRenderer` is the only place that spreads `{...module}`.
- Factories omit optional keys rather than setting `undefined`.
- Optional content renders nothing when absent.
- Exactly one `h1` per page (from `TextHero`).
- No email or socials in new sections.
- Copy is placeholder where the spec says so. Use the spec's strings verbatim.
- Commits end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. A case study without `sticker`: no empty sticker element renders. (Task 3, verified in Task 5 by temporarily removing the key.)
2. `HighlightTitle` with no `highlight`: no stray space or empty `Highlight` (existing behaviour; must survive Task 1).
3. Home page unchanged after `HighlightTitle` gains `variant`: highlights stay yellow. (Task 5 browser check of `/`.)
4. Long case study title at 390px: wraps, no horizontal scroll (`CaseStudy` handles it; check in Task 5).
5. The Work nav link has `aria-current="page"` on `/work` (existing `DesktopNav`; check in Task 5).

---

### Task 1: `HighlightTitle` variant

**Files:**

- Modify: `src/components/_atoms/Highlight/index.ts`
- Modify: `src/features/shared/components/HighlightTitle/HighlightTitle.tsx`

**Interfaces:**

- Produces: `IHighlightTitle { title: string; highlight?: string; variant?: THighlightVariants['variant'] }`. `@atoms/Highlight` exports `type THighlightVariants`.

- [ ] **Step 1:** Export `type THighlightVariants` from `@atoms/Highlight/index.ts` (re-exported from `./Highlight.variants`, as `@atoms/Button` does for `TButtonVariants`).
- [ ] **Step 2:** Add optional `variant` to `IHighlightTitle` and pass it to `<Highlight variant={variant}>`. No default in `HighlightTitle`; `Highlight` already defaults to `primary`.
- [ ] **Step 3:** Run `pnpm typecheck && pnpm lint`. Expected: both pass.
- [ ] **Step 4: Commit** `feat(features): let HighlightTitle choose the highlight variant`

---

### Task 2: `TextHeroModule`

**Files:**

- Create: `src/features/marketing/modules/TextHeroModule/TextHeroModule.tsx`, `index.ts`
- Modify: `src/features/page/constants.ts`, `src/features/page/types.ts`, `src/features/page/ModuleRenderer/ModuleRenderer.tsx`

**Interfaces:**

- Consumes: `HighlightTitle` `variant` (Task 1); `TextHero` from `@organisms/TextHero`.
- Produces: `MODULE_TYPE.TEXT_HERO = 'TEXT_HERO'`; `TTextHeroModuleData` and `TextHeroModule` exported from `@features/marketing/modules/TextHeroModule`.

```ts
export type TTextHeroModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.TEXT_HERO;
  eyebrow?: string;
  title: string;
  highlight?: string;
  intro?: string;
};
```

- [ ] **Step 1:** Add `TEXT_HERO`, add `TTextHeroModuleData` to `TModule`, add the `ModuleRenderer` case.
- [ ] **Step 2:** Implement `TextHeroModule`: `<TextHero id={anchorId} variant="accentPink" eyebrow intro title={<HighlightTitle title highlight variant="secondary" />} />`.
- [ ] **Step 3:** Run `pnpm typecheck && pnpm lint`. Expected: both pass.
- [ ] **Step 4: Commit** `feat(features): add TextHeroModule`

---

### Task 3: `CaseStudiesModule`

**Files:**

- Create: `src/features/work/modules/CaseStudiesModule/CaseStudiesModule.tsx`, `index.ts`
- Create: `src/features/work/modules/CaseStudiesModule/components/CaseStudyItem/CaseStudyItem.tsx`, `index.ts`
- Modify: `src/features/page/constants.ts`, `src/features/page/types.ts`, `src/features/page/ModuleRenderer/ModuleRenderer.tsx`

**Interfaces:**

- Consumes: `CaseStudy` from `@molecules/CaseStudy`; `ProjectList` from `@organisms/ProjectList`.
- Produces: `MODULE_TYPE.CASE_STUDIES = 'CASE_STUDIES'`; `TCaseStudiesModuleData`, `TCaseStudy`, `TCaseStudyImage`, `CaseStudiesModule` exported from `@features/work/modules/CaseStudiesModule`.

```ts
export type TCaseStudyImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type TCaseStudy = {
  slug: string;
  tag: string;
  title: string;
  description: string;
  brief: string;
  whatWeDid: string;
  sticker?: string;
  image: TCaseStudyImage;
};

export type TCaseStudiesModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.CASE_STUDIES;
  caseStudies: TCaseStudy[];
};
```

`ICaseStudyItem { tag; title; description; brief; whatWeDid; sticker?; imageSrc; imageAlt }` (all `string`, `sticker` optional).

- [ ] **Step 1:** Register `CASE_STUDIES` in constants, `TModule` and `ModuleRenderer`.
- [ ] **Step 2:** Implement `CaseStudyItem`: `CaseStudy variant="accentPink"` → `Media` (`next/image` `fill`, `alt={imageAlt}`, `sizes="(min-width: 48rem) 63vw, 100vw"`), `Sticker` only if `sticker`, `Body` → `Content` (`Tag case="sentence"`, `Title`, `Description`), `Detail title="The brief"` with `brief`, `Detail title="What we did"` with `whatWeDid`. The two heading strings live here, not in data.
- [ ] **Step 3:** Implement `CaseStudiesModule`: `<ProjectList id={anchorId} variant="primary">` with no header, `ProjectList.Items items={caseStudies} getId={({ item }) => item.slug}` rendering `CaseStudyItem` with props by name. No transform function needed: fields map one to one.
- [ ] **Step 4:** Run `pnpm typecheck && pnpm lint`. Expected: both pass.
- [ ] **Step 5: Commit** `feat(features): add CaseStudiesModule`

---

### Task 4: `CallToActionModule`

**Files:**

- Create: `src/features/marketing/modules/CallToActionModule/CallToActionModule.tsx`, `index.ts`
- Modify: `src/features/page/constants.ts`, `src/features/page/types.ts`, `src/features/page/ModuleRenderer/ModuleRenderer.tsx`

**Interfaces:**

- Consumes: `CallToAction` from `@organisms/CallToAction`; `Action`, `TAction` from `@features/shared/components/Action`.
- Produces: `MODULE_TYPE.CALL_TO_ACTION = 'CALL_TO_ACTION'`; `TCallToActionModuleData`, `CallToActionModule` exported from `@features/marketing/modules/CallToActionModule`.

```ts
export type TCallToActionModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.CALL_TO_ACTION;
  title: string;
  highlight?: string;
  action: TAction;
};
```

- [ ] **Step 1:** Register `CALL_TO_ACTION` in constants, `TModule` and `ModuleRenderer`.
- [ ] **Step 2:** Implement: `<CallToAction id={anchorId} title={<HighlightTitle title highlight />}>` with child `<Action action variant="onInk" size="xl" hasArrow />`.
- [ ] **Step 3:** Run `pnpm typecheck && pnpm lint`. Expected: both pass.
- [ ] **Step 4: Commit** `feat(features): add CallToActionModule`

---

### Task 5: Work page definition, template and route

**Files:**

- Create: `src/features/page/definitions/work/index.ts`, `modules/hero.ts`, `modules/case-studies.ts`, `modules/cta.ts`
- Create: `src/components/_templates/WorkTemplate/WorkTemplate.tsx`, `index.ts`
- Create: `src/app/work/page.tsx`
- Modify: `docs/agents/features.md`

**Interfaces:**

- Consumes: the three module data types (Tasks 2–4).
- Produces: `WORK_PAGE: TPageDefinition`; `WorkTemplate`, `IWorkTemplateProps { pageData: TPageDefinition }` from `@templates/WorkTemplate`.

- [ ] **Step 1:** Factories, each importing only its data type and `MODULE_TYPE`:
  - `createTextHeroModule()`: `_key: 'hero'`, eyebrow `Work`, title `Our`, highlight `work`, intro `Websites for business owners launching their first site, rebranding, or replacing a dated one.`
  - `createCaseStudiesModule()`: `_key: 'case-studies'`, one item: slug `speech-hoppy`, tag `Web design`, title `Speech Hoppy`, description `[One line on the project and what we built]`, brief `[What Speech Hoppy needed from its site]`, whatWeDid `[Design, build and anything else we delivered]`, sticker `Launching soon`, image copied from `definitions/home/modules/featured-work.ts` (src, alt, 1379×920).
  - `createCallToActionModule()`: `_key: 'cta'`, title `Next launch:`, highlight `yours.`, action `{ label: 'Start your project', href: '/contact' }`.
  - `index.ts`: `WORK_PAGE` with modules in that order.
- [ ] **Step 2:** `WorkTemplate`: same body as `HomeTemplate`, own `IWorkTemplateProps`.
- [ ] **Step 3:** `src/app/work/page.tsx`: `metadata` title `Work | Pixelhop`, description = the hero intro string; default export renders `<WorkTemplate pageData={WORK_PAGE} />`.
- [ ] **Step 4:** In `docs/agents/features.md`, under "Emphasised title words…", add that `HighlightTitle` takes an optional `variant` the module sets (e.g. `secondary` paper on pink).
- [ ] **Step 5:** Run `pnpm typecheck && pnpm lint && pnpm build`. Expected: all pass; build lists `/work` as static.
- [ ] **Step 6:** Browser check `/work` at 390px and 1440px against the [Work board](https://claude.ai/artifact/U1aHvG5GJgDdsit8VDUwtN#artboard-Work):
  - one `h1` ("Our work", paper highlight); `h2` "Speech Hoppy"; `h3` "The brief", "What we did"; CTA "yours." yellow.
  - Work nav link has `aria-current="page"`; no horizontal scroll at 390px.
  - Temporarily delete `sticker` from the factory: no sticker renders. Restore it.
  - `/` looks unchanged (highlights yellow).
- [ ] **Step 7: Commit** `feat(work): add the work page`

---

## Self-review notes

- Spec coverage: HighlightTitle (T1), three modules + registration (T2–4), definition, template, route, metadata, docs, checks (T5). Home and `ContactModule` untouched.
- Spec's "left to builder" on `transformCaseStudies`: decided in T3 (not needed).
