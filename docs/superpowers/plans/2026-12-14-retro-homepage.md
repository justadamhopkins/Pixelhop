# Retro homepage implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the home page to match canvas `dabb42b3` boards `Home-retro` and `Home-retro-phone`, each section a feature module over a generic organism.

**Architecture:** `HOME_PAGE` lists five module factories; `ModuleRenderer` maps each to its module; modules pass data into existing organisms and compose art from atoms. Organisms only gain a part or variant where the board can't be reached otherwise.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind 4, `@lynstack/class-recipe`.

**Spec:** `docs/superpowers/specs/2026-12-14-retro-homepage-design.md`

## Global constraints

- Copy is the design's, word for word (spec, Copy section).
- Follow `docs/agents/features.md`, `atomic-design.md`, `class-recipe.md`: serialisable data, modules own colour, server components, no `className` prop, `variant` is colour only, `is`/`has` booleans, single values as named props.
- No tests or Storybook (project rule). Every task's check is `pnpm typecheck && pnpm lint && pnpm test`, then a look at https://pixelhop.localhost (or `pnpm next dev`) at 390px, 768px and 1440px against the board.
- Board values: `read_file` canvas `dabb42b3`, `project/Home-retro.dc.html` (desktop) and `project/Home-retro-phone.dc.html`. Board 980px = `lg`, 640px = `sm`.
- Conventional commits, no co-author or AI attribution lines.
- Each organism or molecule change is also shown on /foundations.

## Review focus

- Long titles at 320px: no horizontal scroll on the page (`overflow-x` from stickers hanging off the hero stage and project card).
- Stickers and the bunny are decorative or named once: ring has `role="img"` label "Built right, built fast"; "Launching soon" icon `aria-hidden`.
- Exactly one `h1` (Hero); section titles `h2`; card and step titles `h3`.
- `prefers-reduced-motion`: bunny hop off (already in `Hero.Art`), no new motion added.
- Services page still renders its How we work section with numbers, eyebrow and blue look after Task 6.

---

### Task 1: Remove Why Pixelhop

**Files:**

- Delete: `src/features/marketing/modules/WhyPixelhopModule/`, `src/features/page/definitions/home/modules/why-pixelhop.ts`
- Modify: `src/features/page/constants.ts` (drop `WHY_PIXELHOP`), `src/features/page/types.ts` (drop union member), `src/features/page/ModuleRenderer/ModuleRenderer.tsx` (drop case), `src/features/page/definitions/home/index.ts`, `docs/agents/features.md` (drop mentions)

- [ ] **Step 1:** Delete and edit the files above. Leave `ReasonList` and its foundations showcase.
- [ ] **Step 2:** `grep -rn "WhyPixelhop\|WHY_PIXELHOP" src docs/agents` returns nothing. Icons only it used (`ai-native`, `fast-turnaround`, `direct-to-team`, `attention-to-detail`): keep any still used by `src/app/foundations`; delete the rest from `Icon.tsx` and `icons/`.
- [ ] **Step 3:** Run checks. Expected: pass.
- [ ] **Step 4:** Commit `refactor: remove why pixelhop from home`.

### Task 2: Action takes an icon

**Files:**

- Modify: `src/features/shared/components/Action/Action.tsx`, `src/features/marketing/modules/HeroModule/HeroModule.tsx`

**Interfaces:**

- Produces: `IAction { action: TAction; variant?; size?; icon?: TIconName }`. `hasArrow` removed. Icon renders after the label at `size="inherit"`.

- [ ] **Step 1:** Replace `hasArrow` with `icon`; update the one caller (`hasArrow={true}` → `icon="arrow-right"`).
- [ ] **Step 2:** Run checks. Commit `refactor: let action take any icon`.

### Task 3: Hero

**Files:**

- Modify: `src/components/_organisms/Hero/components/Art/Art.tsx`, `src/components/_organisms/Hero/Hero.tsx`
- Create: `src/components/_organisms/Hero/components/Frame/`, `.../Badge/`, `.../Sticker/` (each `<Name>.tsx` + `index.ts`)
- Modify: `src/app/foundations/page.tsx` (hero showcase), `src/features/marketing/modules/HeroModule/HeroModule.tsx`, `src/features/page/definitions/home/modules/hero.ts`

**Interfaces:**

- Produces:
  - `Hero.Art` keeps the stage, dots and bunny; its children now sit in a `relative` box over the stage, not in the browser position.
  - `Hero.Frame` (children): the browser position and tilt that `Art` holds today (`left-[9%] right-[12%] bottom-[15%] -rotate-3`).
  - `Hero.Badge { icon: TIconName; label: string }`: icon top-left hanging off the stage (board `.rc-ring`: `left:-48px; top:-40px`, 160px, `-12deg`; phone: `left:-10px; top:-30px`, 110px), `role="img"` with `label`.
  - `Hero.Sticker = IStickerProps`: oval bottom-right (board `.rc-oval`: `right:-18px; bottom:28px`; phone `right:-6px`), same pattern as `SplitSection.Sticker`.
- Hero module data: `THeroModuleData` loses `label`; gains `badge: { icon: 'BUILT_RIGHT'; label: string }`, `sticker: string`, `image: TProjectImage`-shaped `{ src; alt; width; height }` (own type `THeroImage`). Module maps `BUILT_RIGHT` → `sticker-ring` in a `const badgeIconMap`.

- [ ] **Step 1:** Build the three parts and move the browser position from `Art` into `Frame`.
- [ ] **Step 2:** Update the foundations hero showcase to use `Frame`, `Badge icon="sticker-ring"`, `Sticker label="AI-native"`.
- [ ] **Step 3:** `HeroModule`: no `label`; title via `HighlightTitle`; actions `Action icon="arrow-right"` (primary, `size="lg"`) and `Action variant="secondary"` (replaces `TextLink`); art `Hero.Frame` > `BrowserFrame` > `next/image` (decorative, `alt=""`), `Hero.Badge`, `Hero.Sticker`.
- [ ] **Step 4:** Hero data: intro "An AI-native studio helping businesses launch and rebrand, working directly with you, no layers in between. We use current AI tools, so your site goes live sooner."; badge label "Built right, built fast"; sticker "AI-native"; image `/images/work/speech-hoppy.webp`, 1379×920.
- [ ] **Step 5:** Run checks; compare hero to board at 390/768/1440. No horizontal scroll at 320px.
- [ ] **Step 6:** Commit `feat: build the retro home hero` (organism and module may be two commits).

### Task 4: Latest project

**Files:**

- Modify: `src/components/_molecules/ProjectCard/components/Sticker/Sticker.tsx`, `src/app/foundations/ProjectCardShowcase.tsx`
- Modify: `src/features/work/modules/FeaturedWorkModule/FeaturedWorkModule.tsx`, `.../components/ProjectItem/ProjectItem.tsx`, `src/features/page/definitions/home/modules/featured-work.ts`

**Interfaces:**

- Produces: `ProjectCard.Sticker { icon: TIconName }` renders `Icon` (`aria-hidden`) sized by the sticker slot (board `.p-stk`: `clamp(96px,10vw,132px)`, `rotate(12deg)`). `label` prop removed. `CaseStudy.Sticker` is untouched.
- `TProject.sticker?: 'LAUNCHING_SOON'`; module maps it with `const stickerIconMap = { LAUNCHING_SOON: 'sticker-round' }`.
- `TFeaturedWorkModuleData`: `eyebrow` and `footerAction` removed; `action: TAction` added.

- [ ] **Step 1:** Change `ProjectCard.Sticker`; update the three showcase uses to `icon="sticker-round"`.
- [ ] **Step 2:** Module: `ProjectList` default `variant` (surface, not `accentBlue`); `SectionHeader title` with child `Action variant="secondary" size="sm" icon="arrow-up-right"`; no `ProjectList.Footer`.
- [ ] **Step 3:** Data: title "Our latest project", action "See all work" `/work`, sticker `LAUNCHING_SOON`, rest unchanged.
- [ ] **Step 4:** Run checks; compare with board (yellow card, pink stage, sticker on the split at desktop, top-right on phone).
- [ ] **Step 5:** Commit `feat: match the latest project section to the retro home`.

### Task 5: Services bento

**Files:**

- Modify: `src/features/services/modules/ServicesModule/ServicesModule.tsx`, `.../components/ServiceItem/ServiceItem.tsx`, `src/features/page/definitions/home/modules/services.ts`

**Interfaces:**

- `TService { title; text; href; art?: 'WEBSITE_DESIGN' }`; module maps `WEBSITE_DESIGN` → `website-design`.
- `TServicesModuleData`: `eyebrow` removed.
- `IServiceItem` adds `art?: TIconName`; renders `ServiceCard.Title`, optional `ServiceCard.Art` > `Icon size="xl"` (resize in `Art` only if the board's 78%/280px art can't be reached), `ServiceCard.Footer` > `Text` + `Cta label={title}`.

- [ ] **Step 1:** `serviceInks` order `accentGreen`, `accentBlue`, `accentPink`, `accentYellow`.
- [ ] **Step 2:** Header action becomes `Action variant="secondary" size="sm" icon="arrow-up-right"`.
- [ ] **Step 3:** Data: title "Four jobs we take on", action "See all services" `/services`; service 1 gets `art: 'WEBSITE_DESIGN'`; service 2 text "Sites that load fast and work on phones."
- [ ] **Step 4:** Run checks; compare grid at 390 (one column), 768 (two, first and last span), 1440 (big first tile spans two rows, last spans two columns).
- [ ] **Step 5:** Commit `feat: match the services bento to the retro home`.

### Task 6: Chat to launch

**Files:**

- Modify: `src/components/_molecules/ProcessStep/ProcessStep.tsx`, `src/components/_organisms/ProcessStepList/ProcessStepList.tsx`
- Create: `src/components/_organisms/SectionLayout/components/Note/` (`Note.tsx`, `index.ts`); modify `SectionLayout.tsx` to add `SectionLayout.Note`
- Modify: `src/features/services/modules/HowWeWorkModule/HowWeWorkModule.tsx`, `src/features/page/definitions/home/modules/how-we-work.ts`, foundations showcases for step and section layout

**Interfaces:**

- `IProcessStepProps.number?: string`; number renders only when set. `ProcessStepList` keys items by `title`.
- `SectionLayout.Note` (children): `p`, bold, `max-w-[26ch]`, `text-balance`, right-aligned at `sm` and up (board `.rc-sub`).
- `TProcessStep.number?: string`; `THowWeWorkModuleData.eyebrow?: string`.
- `accentLookMap.none` becomes `{ section: 'primary', note: null, step: 'accentYellow', lastStep: 'accentYellow' }`; other looks gain `step: 'primary'` and keep their sticker. `note: null` renders `SectionLayout.Note`.

- [ ] **Step 1:** Organism and molecule edits; show a numberless step and a `Note` on /foundations.
- [ ] **Step 2:** Module edits above.
- [ ] **Step 3:** Home data: no eyebrow, title "Chat to launch", note "Fast turnaround: chat to launch in [X] weeks", steps without numbers, step 3 text "We build it. You see it as it goes."
- [ ] **Step 4:** Run checks; compare home bands with board; open /services and confirm its section is unchanged (numbers, eyebrow, blue, sticker note).
- [ ] **Step 5:** Commit `feat: match chat to launch to the retro home`.

### Task 7: Next launch

**Files:**

- Create: `src/features/marketing/modules/NextLaunchModule/NextLaunchModule.tsx`, `index.ts`; `src/features/page/definitions/home/modules/next-launch.ts`
- Modify: `src/features/page/constants.ts` (`NEXT_LAUNCH`), `types.ts`, `ModuleRenderer.tsx`, `definitions/home/index.ts`, `docs/agents/features.md` (domains/modules list if it names modules)

**Interfaces:**

- `TNextLaunchModuleData = TModuleBase & { type: typeof MODULE_TYPE.NEXT_LAUNCH; title: string; action: TAction; slotLabel: string }`.
- Renders `CallToAction variant="onPrimary"` > `CallToAction.Copy` > `SectionLayout.Title size="displayL"` + `ActionGroup` > `Action variant="onPrimary" icon="arrow-right"`; then `BrowserSlot` with `slotLabel` (same as the foundations showcase).

- [ ] **Step 1:** Build module, factory, wiring. Data: title "Next launch: yours.", action "Start your project" `/contact`, slot "Your site here". `_key: 'next-launch'`.
- [ ] **Step 2:** `HOME_PAGE.modules` order: hero, featured work, services, how we work, next launch.
- [ ] **Step 3:** Run checks; compare with board.
- [ ] **Step 4:** Commit `feat: add next launch to the home page`.

### Task 8: Whole page check

- [ ] **Step 1:** `pnpm typecheck && pnpm lint && pnpm test && pnpm build`. Expected: all pass.
- [ ] **Step 2:** Home at 320, 390, 768, 1024, 1440 against both boards; work through Review focus.
- [ ] **Step 3:** `grep -rn "eyebrow\|footerAction\|hasArrow" src/features` shows only Services-page eyebrow uses.
- [ ] **Step 4:** Commit any fixes as `fix: …`.
