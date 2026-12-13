# Retro organisms implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build every organism the retro site pages need on `retro-*` tokens, add the `Stage` and `Reel` atoms, and delete the old-design components and the modules that use them.

**Architecture:** Restyle existing organisms in place; add new organisms only for sections nothing covers. Organisms are compounds that take atoms and molecules as children. Features get only the edits needed to compile.

**Tech stack:** Next.js 16, React, TypeScript, Tailwind 4, `@lynstack/class-recipe` (`cva`/`sva` via `@libs/classRecipe/recipe`).

**Spec:** `docs/superpowers/specs/2026-12-13-retro-organisms-design.md`

## Global constraints

- Read `docs/agents/atomic-design.md`, `docs/agents/class-recipe.md` and `docs/agents/coding-standards.md` before the first task. Their rules hold on every task.
- Touched components use only `retro-*` token classes (`bg-retro-*`, `text-retro-*`, `border-retro`, `border-retro-ink`, `type-retro-*`, `p-retro-*`, `gap-retro-*`, `py-retro-section`, `rounded-retro-*`, `duration-retro-*`, `ease-retro-spring`). No v1 tokens (`bg-surface`, `type-body-lg`, `p-space-*`, `gap-space-*`, `py-space-*`) left in a touched organism.
- Flat: no shadows, so drop shadow-room padding (`pr-1.5 pb-1.5`, `pr-2.5 pb-2.5`) from touched lists.
- `variant` is colour only, from the fixed list (`primary`, `secondary`, `tertiary`, `on<Token>`, `accent<Colour>`). Other axes: `size`, `layout`, `is*`/`has*`.
- No `className` prop (`TWithoutClassName` / `TPolymorphicProps`). Recipe in `<Name>.variants.ts`, exports `<name>Variants` and `T<Name>Variants`. Native children types. No external spacing. Imports from the same layer or lower.
- Single values are named string props (`title`, `lede`, `word`, `label`). No ReactNode slot props except the existing `Hero` `title` (it carries `Highlight`). Multi-part content is compound parts passed as children.
- Heroes build their own `h1`. Section headers come from `SectionLayout` parts as children.
- Size with padding; no fixed `w-*`/`h-*`/`max-h-*`. One allowed exception: the `Reel` window `h-[1em]` (the window is one symbol tall by definition).
- Single values through `@theme` namespaces (`--animate-*`, `--text-*`); `@utility` only for combinations; never inline `[--var:...]` for a single value.
- Board 980px → `lg`, 640px → `sm`.
- Out of scope: forms and the contact form organism, header / menu / footer organisms, feature wiring of new organisms, v1 token removal, the reel jam animation.
- No tests or Storybook. Each task's check: `pnpm typecheck && pnpm lint` pass, and the /foundations showcase renders at https://pixelhop.localhost/foundations (or `pnpm next dev`) at 320px and 1440px. Final task also runs `pnpm test`.
- Commits: conventional, no Co-Authored-By or AI attribution lines.

## Board source

Values come from canvas `dabb42b3-c143-45ca-bd50-aedd3b228df3`. Read with the claude-artifacts `read_file` tool, `paths: ["project/Retro-organisms.dc.html", "project/Retro-organisms-2.dc.html", "project/Retro-organisms-3.dc.html", "project/Retro-organisms-4.dc.html", "project/Retro-organisms-5.dc.html"]`, and the `project/Site-*.dc.html` pages for page context. Each board's `<helmet><style>` holds the CSS; each task names the board classes. Hex → token and px → token maps are in `docs/superpowers/plans/2026-12-12-retro-atoms-molecules.md` ("Board source").

## Review focus

1. Reduced motion: under `prefers-reduced-motion: reduce` every `Reel` shows its last symbol with no movement, and the hero bunny does not hop. Task 3 and Task 5 showcases are checked with devtools emulation.
2. Long words at 320px: a 14-letter `TileHero` word wraps its tiles, a 20-character `OutlineHero` word breaks, a 5-reel `StatusHero` still fits. Each showcase includes one long example.
3. Screen readers: `TileHero` and `StatusHero` read the word / status once (`VisuallyHidden` or `aria-label`); tiles, reels, stage art and dots are `aria-hidden`. Check the accessibility tree in devtools.
4. Reels of different lengths (1, 3 and 8 symbols) start and land together and stop on the last symbol. Task 3 showcase shows all three side by side.
5. Deleted modules: `/`, `/work` and `/services` render with no runtime error after Task 1, and no page definition still names a removed `MODULE_TYPE`.

---

### Task 1: Delete old-design components and their modules

**Files:**

- Delete: `src/components/_molecules/TeamMember/`, `src/components/_molecules/TileGrid/`, `src/components/_molecules/Testimonial/`
- Delete: `src/components/_organisms/QuoteBlock/`, `src/components/_organisms/CallToAction/`
- Delete: `src/features/testimonials/modules/TestimonialsModule/` (and `src/features/testimonials/` if nothing else is left), `src/features/marketing/modules/ContactModule/`, `src/features/marketing/modules/CallToActionModule/`
- Delete: `src/features/page/definitions/home/modules/testimonials.ts`, `home/modules/contact.ts`, `work/modules/cta.ts`, `services/modules/cta.ts`
- Modify: `src/features/page/constants.ts` (drop `TESTIMONIALS`, `CONTACT`, `CALL_TO_ACTION`; keep `TEXT_HERO`), `src/features/page/types.ts`, `src/features/page/ModuleRenderer/ModuleRenderer.tsx`, `src/features/page/definitions/{home,work,services}/index.ts`
- Modify: `src/components/_organisms/Hero/Hero.tsx` (remove the `tiles` prop and `TileGrid` import only)
- Modify: `src/app/foundations/page.tsx` (remove Testimonial, Team member, Tile grid, QuoteBlock and CallToAction showcases, and the Hero `tiles` usage)
- Modify: `docs/agents/atomic-design.md`, `docs/agents/features.md`, `docs/agents/coding-standards.md`, `docs/agents/claude-memory.md` (remove references to deleted components and modules; leave older specs and plans alone)

`TextHero` stays until Task 8 replaces it.

- [ ] **Step 1:** Delete the files and edit the modules list above.
- [ ] **Step 2:** Run `grep -rn "TeamMember\|TileGrid\|Testimonial\|QuoteBlock\|CallToAction\|ContactModule\|TESTIMONIALS\|CALL_TO_ACTION\|MODULE_TYPE.CONTACT" src docs/agents`. Expected: no matches.
- [ ] **Step 3:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 4:** Load `/`, `/work`, `/services`, `/foundations`. Expected: each renders; Home, Work and Services end without a closing section.
- [ ] **Step 5:** Commit: `refactor: remove old-design components and their modules`.

### Task 2: Stage atom

**Files:**

- Create: `src/components/_atoms/Stage/Stage.tsx`, `Stage.variants.ts`, `index.ts`
- Modify: `src/app/foundations/page.tsx` (Stage section in the atoms list)

**Interfaces:**

- Produces: `Stage` from `@atoms/Stage`, `IStageProps extends TStageVariants, TWithoutClassName<ComponentPropsWithoutRef<'div'>>`. Renders a `div` holding `children`.
- Produces: `TStageVariants`: `variant` `accentGreen | accentBlue` (default `accentGreen`), `hasDots` boolean (default `false`).

- [ ] **Step 1:** Write the recipe from board `.ab-stage` (`border-retro border-retro-ink`, 28px radius → `rounded-retro-panel`, colour fill per variant) and `.ab-bstage` for `hasDots` (1.5px ink dots on a 24px grid as a `bg-[radial-gradient(...)]` with `bg-size-[24px_24px]`, `aspect-square`). Colours in every `variant` option, none in `base`.
- [ ] **Step 2:** Write `Stage.tsx` and `index.ts` matching the Interfaces.
- [ ] **Step 3:** Showcase: both variants, each with and without `hasDots`, holding a `Placeholder`.
- [ ] **Step 4:** Run `pnpm typecheck && pnpm lint`. Expected: no errors. Check /foundations at 320px and 1440px.
- [ ] **Step 5:** Commit: `feat: add stage atom`.

### Task 3: Reel atom

**Files:**

- Create: `src/components/_atoms/Reel/Reel.tsx`, `Reel.variants.ts`, `index.ts`
- Modify: `src/styles/retro/semantic/motion.css` (animation token and keyframes)
- Modify: `src/app/foundations/page.tsx` (Reel section)

**Interfaces:**

- Produces: `--animate-reel-spin: reel-spin 3.4s cubic-bezier(0.6, 0, 0.25, 1.12) 1 forwards` in `@theme`, with `@keyframes reel-spin { to { translate: 0 calc(-100% + 1em); } }` inside the same `@theme` block. Utility: `animate-reel-spin`.
- Produces: `Reel` from `@atoms/Reel`, `IReelProps extends TReelVariants, TWithoutClassName<Pick<ComponentPropsWithoutRef<'span'>, 'children'>>`. Children are the symbols, one element each (`<span>4</span>`, an `<Icon>`, a `<Logo layout="mark">`); the last child is where it lands.
- Produces: `TReelVariants`: `variant` `primary` (yellow) | `secondary` (cream) | `accentBlue` | `accentGreen`, default `primary`.
- Markup: `<span aria-hidden="true" class={root}><span class={strip}>{children}</span></span>`. `sva` slots `root` (`grid h-[1em] overflow-hidden` plus the colour) and `strip` (`grid motion-safe:animate-reel-spin motion-reduce:translate-y-[calc(-100%+1em)]`, cells via `*:grid *:h-[1em] *:place-items-center`).

- [ ] **Step 1:** Add the token and keyframes to `motion.css`.
- [ ] **Step 2:** Write the recipe and component per Interfaces. Colours from board `.e3-c` / `.e3-r` (404 reels yellow, cream, blue; 500 adds green).
- [ ] **Step 3:** Showcase: three reels side by side at `text-[8rem]` with 1, 3 and 8 symbols in different variants, inside a bordered row. Reload to replay.
- [ ] **Step 4:** Run `pnpm typecheck && pnpm lint`. Expected: no errors. Check that all three land together on their last symbol, and with reduced motion emulated they show the last symbol and do not move.
- [ ] **Step 5:** Commit: `feat: add reel atom`.

### Task 4: SectionLayout on retro tokens

**Files:**

- Modify: `src/components/_organisms/SectionLayout/SectionLayout.variants.ts`, `components/Title/Title.tsx` (size options if the board needs others)
- Modify: callers that fail typecheck

**Interfaces:**

- Produces: unchanged API (`SectionLayout` with `Header`, `HeadingGroup`, `Eyebrow`, `Title`, `Intro`; `variant`, `size`). `variant` options become `primary` (surface), `onPrimary`, `accentBlue`, `accentPink`, `accentGreen`, `onInk`, all on `bg-retro-*` / `text-retro-*` / `border-retro-ink`. `size` `md` → board `.rc-sec` padding (`py-retro-section`), `sm` → the page-head padding from `.pg-top`, `none` kept.

- [ ] **Step 1:** Rewrite the recipe from board `.rc-sec`, `.rc-head`, `.rc-h2`, `.pg-top`. Replace `focus-scope-on-ink` / `[--color-focus:...]` with the retro focus approach used by the atoms (`focus-ring-retro-on-ink` scope) if one exists; otherwise keep the current focus override.
- [ ] **Step 2:** Run `pnpm typecheck && pnpm lint`. Expected: no errors. Check the existing Section layout showcase at 320px and 1440px.
- [ ] **Step 3:** Commit: `feat: restyle section layout on retro tokens`.

### Task 5: Hero

**Files:**

- Modify: `src/components/_organisms/Hero/Hero.tsx`, `index.ts`
- Create: `src/components/_organisms/Hero/Hero.variants.ts`, `components/Actions/`, `components/Art/`
- Modify: `src/styles/retro/semantic/motion.css` (bunny hop token)
- Modify: `src/features/marketing/modules/HeroModule/HeroModule.tsx` (wrap the actions in `Hero.Actions`)
- Modify: `src/app/foundations/page.tsx` (Hero showcase)

**Interfaces:**

- Consumes: `Stage` (Task 2), `Sticker` `layout="oval"`, `Logo` `layout="mark"`, `ActionRow`, `ActionGroup`.
- Produces: `Hero` props `label?: string` (oval sticker), `title: ReactNode` (h1), `intro?: string`, children = parts. Parts: `Hero.Actions` (children → `ActionGroup`), `Hero.Art` (children = the browser art, e.g. `<BrowserFrame>`; renders `Stage variant="accentGreen"`, the decorative `hh-dot` pixel squares and the hopping `Logo layout="mark"`, all `aria-hidden` except the children).
- Produces: `--animate-bunny-hop` from board `.hh-bun`, used under `motion-safe:`.

- [ ] **Step 1:** Rebuild the layout from board `.rc-hero`, `.hh-art`, `.hh-br`, `.hh-dot`, `.hh-bun`, `.rc-oval`: text column and art column side by side at `lg`, stacked below.
- [ ] **Step 2:** Update `HeroModule` to pass its actions inside `Hero.Actions` and no art (the user wires art later).
- [ ] **Step 3:** Showcase: full hero with label, highlighted title, intro, two actions and art; one with a 40-character title word.
- [ ] **Step 4:** Run `pnpm typecheck && pnpm lint`. Expected: no errors. Check 320px, 1440px and reduced motion (no hop).
- [ ] **Step 5:** Commit: `feat: rebuild hero on retro tokens`.

### Task 6: ProjectList and ServiceGrid

**Files:**

- Modify: `src/components/_organisms/ProjectList/components/Items/Items.tsx`, `src/components/_organisms/ServiceGrid/ServiceGrid.variants.ts`
- Modify: `src/app/foundations/ProjectCardShowcase.tsx`, `ServiceGridShowcase.tsx` if layouts change

**Interfaces:**

- Produces: `ProjectList` API unchanged. `ServiceGrid` `layout`: `grid` becomes the home bento from board `.a-grid` (item spans from `.a-big` / `.a-wide` applied by position with `*:nth-*` in the recipe); `stack` is the services list from `.sv-list`.

- [ ] **Step 1:** Restyle from board `.wk-col` / `.wk-feat` (project list), `.a-grid`, `.a-tile`, `.a-big`, `.a-wide` (bento) and `.sv-list` / `.sv-row` (service list). Retro gap tokens, no shadow room.
- [ ] **Step 2:** Run `pnpm typecheck && pnpm lint`. Expected: no errors. Check both showcases at 320px and 1440px, bento with 4 items and with 3.
- [ ] **Step 3:** Commit: `feat: restyle project list and service grid on retro tokens`.

### Task 7: ProcessStepList and ReasonList

**Files:**

- Modify: `src/components/_organisms/ProcessStepList/ProcessStepList.tsx`, `components/ProcessStepItem/ProcessStepItem.variants.ts`
- Modify: `src/components/_organisms/ReasonList/ReasonList.variants.ts`, `components/ReasonListItem/ReasonListItem.variants.ts`
- Modify: `src/app/foundations/page.tsx` (showcases for both, if missing)

**Interfaces:**

- Produces: both APIs unchanged.

- [ ] **Step 1:** Restyle ProcessStepList from the board steps section (`#rc-steps-h` and its row) and ReasonList from `.rc-why`, using `border-retro border-retro-ink` and retro gaps. If `.rc-why` shows a star sticker and no existing atom draws it, leave it out and note it in the commit body.
- [ ] **Step 2:** Run `pnpm typecheck && pnpm lint`. Expected: no errors. Check at 320px, 768px and 1440px (ProcessStepList has a two-column `md` layout).
- [ ] **Step 3:** Commit: `feat: restyle process step list and reason list on retro tokens`.

### Task 8: TileHero (replaces TextHero)

**Files:**

- Create: `src/components/_organisms/TileHero/TileHero.tsx`, `TileHero.variants.ts`, `index.ts`
- Delete: `src/components/_organisms/TextHero/`
- Modify: `src/features/marketing/modules/TextHeroModule/TextHeroModule.tsx` (render `TileHero`)
- Modify: `src/app/foundations/page.tsx` (TileHero section)

**Interfaces:**

- Consumes: `Tile`, `Logo` `layout="mark"`, `SectionLayout` (`size="sm"`), `VisuallyHidden`.
- Produces: `TileHero` props `ITileHeroProps extends Pick<TSectionLayoutVariants, 'variant'>, TWithoutClassName<Omit<ComponentPropsWithoutRef<'section'>, 'children'>>` with `word: string`, `intro?: string`. Renders `<h1>` with `VisuallyHidden` `word` and an `aria-hidden` row of one `Tile` per letter (spaces skipped) plus one bunny tile, then `intro` as `SectionLayout.Intro`.

- [ ] **Step 1:** Build from board `.pg-top`, `.pg-h1`, `.pg-lede` and the Site-work / Site-services page heads: tile variant order, outline and dividers between tiles, where the bunny tile sits. The tile row wraps at narrow widths.
- [ ] **Step 2:** Point `TextHeroModule` at `TileHero` (`word` from its title, `intro` unchanged). Delete `TextHero`.
- [ ] **Step 3:** Showcase: `WORK`, `SERVICES`, and a 14-letter word.
- [ ] **Step 4:** Run `pnpm typecheck && pnpm lint`; `grep -rn TextHero src --include=*.tsx | grep -v TextHeroModule` returns nothing. Check /work and /services render.
- [ ] **Step 5:** Commit: `feat: add tile hero to replace text hero`.

### Task 9: OutlineHero

**Files:**

- Create: `src/components/_organisms/OutlineHero/OutlineHero.tsx`, `OutlineHero.variants.ts`, `index.ts`
- Modify: `src/app/foundations/page.tsx`

**Interfaces:**

- Consumes: `OutlineDisplay` (`as="h1"`), `SectionLayout`.
- Produces: `OutlineHero` props `text: string`, `lede?: string`, `variant` from `SectionLayout`, children = an optional row under the lede (e.g. `ContactLine`s).

- [ ] **Step 1:** Build from the Site-about and Site-contact page heads (`.pg-top`, `.pg-h1`, `.pg-lede`, `.pg-split`).
- [ ] **Step 2:** Showcase: `ABOUT` with lede; `CONTACT` with lede and two `ContactLine` children; a 20-character word at 320px.
- [ ] **Step 3:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 4:** Commit: `feat: add outline hero`.

### Task 10: SplitSection

**Files:**

- Create: `src/components/_organisms/SplitSection/SplitSection.tsx`, `SplitSection.variants.ts`, `components/Copy/`, `components/Art/`, `index.ts`
- Modify: `src/app/foundations/page.tsx`

**Interfaces:**

- Consumes: `SectionLayout` and its parts, `Stage` (Task 2).
- Produces: `SplitSection` props: `variant` from `SectionLayout`, children = `SplitSection.Copy` (children: `SectionLayout.Header` / `Title` / `Intro` / body text) and `SplitSection.Art` (renders `Stage variant="accentBlue" hasDots`; children = art and an optional `Sticker`, which it positions per board `.ab-oval`).

- [ ] **Step 1:** Build from board `.ab-ai`, `.ab-copy`, `.ab-stage`, `.ab-bstage`, `.ab-oval`, `.ab-bun`: two columns at `lg`, stacked below.
- [ ] **Step 2:** Showcase: the "Who we are" layout with placeholder copy, art and an oval sticker.
- [ ] **Step 3:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 4:** Commit: `feat: add split section`.

### Task 11: CallToAction (next launch)

**Files:**

- Create: `src/components/_organisms/CallToAction/CallToAction.tsx`, `CallToAction.variants.ts`, `components/Copy/`, `index.ts`
- Modify: `src/app/foundations/page.tsx`

**Interfaces:**

- Consumes: `SectionLayout`, `BrowserSlotCard`, `ActionGroup`.
- Produces: `CallToAction` props: `variant` from `SectionLayout`, children = `CallToAction.Copy` (children: `SectionLayout.Title` / `Intro` and an `ActionGroup`) and a `BrowserSlotCard`, laid out per board.

- [ ] **Step 1:** Build from board `#rc-cta-h-nl` section, `.wk-next`, `.wk-slot`, `.wk-slot-bar`, `.wk-slot-body`, `.wk-stk`. Title size from the board's inline `clamp(48px,7vw,104px)` maps to the nearest `type-retro-display-*`.
- [ ] **Step 2:** Showcase: "Next launch:" with a `BrowserSlotCard` and one action.
- [ ] **Step 3:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 4:** Commit: `feat: rebuild call to action as next launch`.

### Task 12: Confirmation

**Files:**

- Create: `src/components/_organisms/Confirmation/Confirmation.tsx`, `Confirmation.variants.ts`, `components/Steps/`, `components/Actions/`, `index.ts`
- Modify: `src/app/foundations/page.tsx`

**Interfaces:**

- Consumes: `NextStep`, `ActionRow`, `ActionGroup`, `Heading`.
- Produces: `Confirmation` props `title: string` (h2), `lede?: string`, children = `Confirmation.Steps` (an `ol`; children are `NextStep as="li"`) and `Confirmation.Actions` (children → `ActionGroup`).

- [ ] **Step 1:** Build from board `.ct-done`, `.ct-next`, `.ct-steps`, `.ct-num` (Retro-organisms-4, `#ct-done-h-cs2`) and Site-contact-sent.
- [ ] **Step 2:** Showcase: "Thanks." with three steps and two actions.
- [ ] **Step 3:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 4:** Commit: `feat: add confirmation organism`.

### Task 13: StatusHero

**Files:**

- Create: `src/components/_organisms/StatusHero/StatusHero.tsx`, `StatusHero.variants.ts`, `components/Reels/`, `components/Actions/`, `index.ts`
- Modify: `src/styles/retro/semantic/typography.css` (reel font size token)
- Modify: `src/app/foundations/page.tsx`

**Interfaces:**

- Consumes: `Reel` (Task 3), `ActionRow`, `ActionGroup`, `ContactLine`.
- Produces: `--text-reel: min(100cqw / 2.9, 340px)` in `@theme` (utility `text-reel`); the frame is an `@container`.
- Produces: `StatusHero` props `title: string` (h1), `lede?: string`, children = `StatusHero.Reels` (prop `label: string`; renders `role="img" aria-label={label}`, the 3px border, 24px radius and dividers between `Reel` children), `StatusHero.Actions` (children → `ActionGroup`), and optional `ContactLine`s.

- [ ] **Step 1:** Build from board `.e3-t`, `.e3-r`, `.e3-c`, `.e3-oops`, `.er-num`, `.er-text`, `.eo-t`, `.eo-b`, `.eo-acts` and Site-404 / Site-500. Below 640px follow the board's `.er-num{font-size:120px}` rule.
- [ ] **Step 2:** Showcase: 404 (three spinning reels: yellow, cream, blue), 500 "OOPS" (four one-symbol reels, two of them `Logo layout="mark"`), and a five-reel example at 320px.
- [ ] **Step 3:** Run `pnpm typecheck && pnpm lint`. Expected: no errors. Check the accessibility tree reads the label once; reduced motion shows the final symbols.
- [ ] **Step 4:** Commit: `feat: add status hero`.

### Task 14: Final check

**Files:**

- Modify: `docs/agents/atomic-design.md` (list `Stage`, `Reel` and the new organisms where the doc lists components)

- [ ] **Step 1:** Update the doc list.
- [ ] **Step 2:** Run `grep -rnE "bg-surface|type-body|p-space-|gap-space-|py-space-|pt-space-|pb-space-" src/components/_organisms`. Expected: no matches.
- [ ] **Step 3:** Run `pnpm typecheck && pnpm lint && pnpm test`. Expected: all pass.
- [ ] **Step 4:** Walk /foundations, `/`, `/work`, `/services` at 320px and 1440px and through the five Review focus items.
- [ ] **Step 5:** Commit: `docs: list retro organisms`.
