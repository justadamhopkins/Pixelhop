# Services Page Modules Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship `/services` (blue text hero, four split service rows, blue process section with ink last step, ink CTA) on the merged services atomic layer.

**Architecture:** Same flow as Home and Work: `src/app/services/page.tsx` → `ServicesTemplate` → `SERVICES_PAGE` → `ModuleRenderer` → modules. `TModuleBase` gains an optional `appearance: { accent }`; `TextHeroModule` and `HowWeWorkModule` map it to variants. One new module, `ServiceDetailsModule`.

**Tech Stack:** Next.js 16 (App Router, server components), TypeScript, Tailwind 4, `@lynstack/class-recipe`, pnpm.

**Spec:** `docs/superpowers/specs/2026-11-30-services-page-modules-design.md`

## Global Constraints

- No test files in this repo. Each task's test is `pnpm typecheck && pnpm lint`; Task 5 adds `pnpm build` and a browser check.
- Read `docs/agents/features.md` first. Copy the shape of `CaseStudiesModule`, `definitions/work/` and `WorkTemplate`.
- No `'use client'` under `src/features`. Every module is a server component.
- Module data types are `type`, `T`-prefixed, never derived from component props. Feature component props are `I<Name>` (no `Props` suffix).
- Data holds content plus the optional `appearance` object only. `appearance` values are theme colour names (`'blue'`), never variant keys (`'accentBlue'`).
- Map data to variants with module-level `as const satisfies Record<…>` maps, never inline ternaries.
- Props passed by name. `ModuleRenderer` is the only place that spreads `{...module}`.
- Factories omit optional keys rather than setting `undefined`.
- Exactly one `h1` per page (from `TextHero`).
- Copy is the spec's, verbatim (including "AI-native tools" and the apostrophe in "Let's talk.").
- Commits are conventional and end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. Home's How we work section looks exactly as before (paper section, yellow sticker, yellow last step) because its data has no `appearance`. (Task 2; checked in Task 5.)
2. Work's hero stays pink after the default moves into a map. (Task 1; checked in Task 5.)
3. A `HowWeWorkModule` with no `note`: no empty sticker renders, on any accent. (Existing guard; must survive Task 2.)
4. Long service title or text at 390px: the row wraps to stacked panels with a horizontal divider and no page scroll. (Task 5.)
5. `/services#design` and `/services#process` land on the right section; the Services nav link has `aria-current="page"`. (Task 5.)

---

### Task 1: `appearance` model and `TextHeroModule` accent

**Files:**

- Modify: `src/features/page/types.ts`
- Modify: `src/features/marketing/modules/TextHeroModule/TextHeroModule.tsx`
- Modify: `src/features/page/definitions/work/modules/hero.ts`
- Modify: `docs/agents/features.md` (Rules, lines 33–34)

**Interfaces:**

- Produces (from `@features/page/types`): `type TAccent = 'yellow' | 'pink' | 'blue'`, `type TAppearance = { accent?: TAccent }`, and `TModuleBase.appearance?: TAppearance` with the JSDoc `/** Presentation only. Values are theme colour names, never variant keys. */`.

- [ ] **Step 1:** Add `TAccent`, `TAppearance` and `appearance?` to `types.ts` as above.
- [ ] **Step 2:** In `TextHeroModule`, destructure `appearance` and add a module-level `heroVariantMap` `as const satisfies Record<TAccent, ITextHeroProps['variant']>`: `yellow → 'onPrimary'`, `pink → 'accentPink'`, `blue → 'accentBlue'`. Pass `heroVariantMap[appearance?.accent ?? 'pink']`. Highlight stays `secondary`.
- [ ] **Step 3:** Add `appearance: { accent: 'pink' }` to Work's `hero.ts`.
- [ ] **Step 4:** In `features.md`, replace "Data holds content only." with: data may carry presentation only in the optional `appearance` object on `TModuleBase`, sparingly; values are theme colour names (`accent: 'blue'`), never variant keys; the module maps them to variants; absent `appearance` means the module's default look. In the serialisable-data rule, keep "no variant names" and note `appearance` is the one presentation field.
- [ ] **Step 5:** Run `pnpm typecheck && pnpm lint`. Expected: both pass.
- [ ] **Step 6: Commit** `feat(features): let modules take an appearance accent`

---

### Task 2: `HowWeWorkModule` accent

**Files:**

- Modify: `src/features/services/modules/HowWeWorkModule/HowWeWorkModule.tsx`

**Interfaces:**

- Consumes: `TAccent` from Task 1.
- Produces: no new exports. `THowWeWorkModuleData` gains `appearance` through `TModuleBase`.

- [ ] **Step 1:** Replace `stepVariantMap` with one module-level look map keyed by `TAccent | 'none'`, each value `{ section, note, lastStep }` typed with `satisfies` against `IProcessStepListProps['variant']`, `IStickerProps['variant']` and `TProcessStepListItem['variant']`:

| key      | section      | note        | lastStep       |
| -------- | ------------ | ----------- | -------------- |
| `none`   | `primary`    | `primary`   | `accentYellow` |
| `yellow` | `onPrimary`  | `secondary` | `accentInk`    |
| `pink`   | `accentPink` | `secondary` | `accentInk`    |
| `blue`   | `accentBlue` | `secondary` | `accentInk`    |

- [ ] **Step 2:** Change `transformSteps` to `(steps: TProcessStep[], lastStepVariant: TProcessStepListItem['variant']): TProcessStepListItem[]`; non-last steps stay `primary`.
- [ ] **Step 3:** In the component, pick the look with `appearance?.accent ?? 'none'`, pass `variant={look.section}` to `ProcessStepList` and `variant={look.note}` to `Sticker`. Keep the `{note && …}` guard.
- [ ] **Step 4:** Run `pnpm typecheck && pnpm lint`. Expected: both pass.
- [ ] **Step 5: Commit** `feat(features): let HowWeWorkModule follow the page accent`

---

### Task 3: `ServiceDetailsModule`

**Files:**

- Create: `src/features/services/modules/ServiceDetailsModule/ServiceDetailsModule.tsx`, `index.ts`
- Create: `src/features/services/modules/ServiceDetailsModule/components/ServiceDetailItem/ServiceDetailItem.tsx`, `index.ts`
- Modify: `src/features/page/constants.ts`, `src/features/page/types.ts`, `src/features/page/ModuleRenderer/ModuleRenderer.tsx`

**Interfaces:**

- Produces: `MODULE_TYPE.SERVICE_DETAILS = 'SERVICE_DETAILS'`; `type TServiceDetail = { slug: string; title: string; text: string }`; `type TServiceDetailsModuleData = TModuleBase & { type: typeof MODULE_TYPE.SERVICE_DETAILS; eyebrow?: string; title: string; intro?: string; services: TServiceDetail[] }`; `ServiceDetailsModule`. `index.ts` exports the component and both types.
- Item: `interface IServiceDetailItem { slug: string; title: string; text: string }`.

- [ ] **Step 1:** Add the `MODULE_TYPE` key, write the types and the module: `ServiceGrid` with `id={anchorId}`, `variant="primary"`, `layout="stack"`, `items={services}`, `getId` → `item.slug`, `render` → `<ServiceDetailItem slug title text />`, and `<SectionHeader eyebrow title intro />` as children.
- [ ] **Step 2:** Write `ServiceDetailItem`: `<ServiceDetail id={slug} title={title}>{text}</ServiceDetail>`.
- [ ] **Step 3:** Add `TServiceDetailsModuleData` to the `TModule` union and a `SERVICE_DETAILS` case to `ModuleRenderer`.
- [ ] **Step 4:** Run `pnpm typecheck && pnpm lint`. Expected: both pass (the `assertNever` default proves the case is wired).
- [ ] **Step 5: Commit** `feat(features): add ServiceDetailsModule`

---

### Task 4: Services definition, template and route

**Files:**

- Create: `src/features/page/definitions/services/index.ts`
- Create: `src/features/page/definitions/services/modules/hero.ts`, `service-details.ts`, `how-we-work.ts`, `cta.ts`
- Create: `src/components/_templates/ServicesTemplate/ServicesTemplate.tsx`, `index.ts`
- Create: `src/app/services/page.tsx`

**Interfaces:**

- Consumes: `TTextHeroModuleData`, `TServiceDetailsModuleData`, `THowWeWorkModuleData`, `TCallToActionModuleData`, `MODULE_TYPE`.
- Produces: `SERVICES_PAGE: TPageDefinition`; `ServicesTemplate` with `IServicesTemplateProps { pageData: TPageDefinition }`.

- [ ] **Step 1:** Write the four factories (`createTextHeroModule`, `createServiceDetailsModule`, `createHowWeWorkModule`, `createCallToActionModule`) with the exact values in the spec's "Page definition" section, and `index.ts` listing them in that order.
- [ ] **Step 2:** Write `ServicesTemplate` as a copy of `WorkTemplate` with the new names.
- [ ] **Step 3:** Write `src/app/services/page.tsx`: `<ServicesTemplate pageData={SERVICES_PAGE} />`, `metadata` title `Services | Pixelhop`, description `Everything a small business needs to launch online or rebrand, from one studio.`
- [ ] **Step 4:** Run `pnpm typecheck && pnpm lint`. Expected: both pass.
- [ ] **Step 5: Commit** `feat(services): add the services page`

---

### Task 5: Build and browser check

**Files:** none unless a check fails.

- [ ] **Step 1:** Run `pnpm build`. Expected: succeeds and lists `/services` as a static route.
- [ ] **Step 2:** Run `pnpm dev`, open https://pixelhop.localhost/services at 1440px and 390px, and compare with the board. Expected:
  - Blue hero, "Our **craft**" with a paper highlight.
  - Paper "Our services" with four split rows; divider vertical at 1440px, horizontal when stacked at 390px; no horizontal scroll.
  - Blue process section, cream "Fast turnaround" sticker, ink last step with yellow number tile.
  - Ink CTA, "Let's talk." in yellow.
  - One `h1`; section titles `h2`; row and step titles `h3`. Services nav link has `aria-current="page"`.
  - `/services#design` and `/services#process` scroll to their sections.
- [ ] **Step 3:** Open `/` and `/work`. Expected: unchanged (Home process section paper with yellow sticker and yellow last step; Work hero pink).
- [ ] **Step 4:** If any fix was needed, commit it as `fix(...)` with a message naming the defect.
