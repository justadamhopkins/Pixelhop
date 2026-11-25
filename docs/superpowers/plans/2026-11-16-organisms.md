# Organisms implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the `Container` atom, the `ActionRow` and `TileGrid` molecules, and the 8 home page organisms from the organisms spec, each shown on `/foundations`.

**Architecture:** `SectionLayout` is the shared section shell (background, padding, border, `Container`, heading via `HeadingGroup`). The 7 section organisms each wrap `SectionLayout` and lay out one kind of molecule. Organisms hold no copy: headings come in as `eyebrow` / `title` / `intro` props, actions as slots, repeated items as arrays.

**Tech stack:** Next.js 16, React 19, Tailwind 4, `@lynstack/class-recipe` (via `@libs/classRecipe/recipe`), next/link.

**Spec:** `docs/superpowers/specs/2026-11-16-organisms-design.md`

## Global constraints

- No tests and no stories. Each task verifies with `pnpm typecheck`, `pnpm lint` and a visual check of `/foundations` (`pnpm dev`, https://pixelhop.localhost/foundations) at 1440px and 390px against the Home board. The last task also runs `pnpm test`.
- Work on the existing branch `feat/organisms`.
- Folder: `<Name>.tsx`, `<Name>.variants.ts`, `index.ts`. `<Name>.variants.ts` exports `<name>Variants` and `T<Name>Variants = VariantsOf<typeof <name>Variants>`. `index.ts` exports the component and its props type.
- Import `cva` / `sva` / `cx` from `@libs/classRecipe/recipe`. `VariantsOf` is the only direct `@lynstack/class-recipe` import.
- Every recipe has `variant` with a `primary` option in `defaultVariants`. No colours in `base`: they live in `primary` and every sibling option.
- No `className` prop anywhere. Native props via `TWithoutClassName<ComponentPropsWithoutRef<'…'>>` (`@typings/utils`) or `TPolymorphicProps` (`@typings/polymorphic`). Never hand-write `children: ReactNode`; `ReactNode` is fine for named slots (`title`, `action`, `actions`, `footer`).
- Props: `interface I<Name>Props` for plain components, `type T<Name>Props<C>` for polymorphic ones.
- Imports: atoms import nothing; molecules import atoms; organisms import molecules, atoms and organisms (`@organisms/<Name>`). Any level may use `@utilities/ListRenderer`.
- Internal spacing only: no margin, positioning or layout width, except `Container` (`mx-auto`, max width, gutter). Size with padding; `min-w-*` floors only. Fluid spacing tokens are `space-*`.
- Lists: the organism renders `ul`/`ol` > `li` and the molecule inside; the `li` draws dividers and arrows. Map with `ListRenderer`.
- Text sizes: only the `type-*` utilities and `text-display|h2|h3|body-lg|body|small`.
- Booleans `is` / `has`.
- Conventional commits ending with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Board source: Home board on https://claude.ai/artifact/U1aHvG5GJgDdsit8VDUwtN (`project/Home.dc.html`). Exact paddings and gaps come from there, converted to padding per `docs/agents/atomic-design.md`.
- Foundations: atoms and molecules get a section inside the existing `max-w-content` wrapper. Organisms render full-bleed after that wrapper (wrap the page's return in a fragment), under a `type-label` `h2` "Organisms", so they show at real width. Organisms that take `as={Link}` cards or render functions go in a `'use client'` showcase file, as `ProjectCardShowcase.tsx` does.

## Review focus

No tests, so each risk is pinned by an example on `/foundations` in the owning task.

1. Section landmarks: every `SectionLayout` with a `title` has an accessible name equal to the heading text only (not eyebrow or intro). Check in the browser's accessibility tree. Pinned in task 4.
2. Long content at 320px: long titles, tile titles and quotes wrap without horizontal page scroll. Only `ProcessStepList` may scroll, inside its own box. Pinned in tasks 3, 4, 9.
3. `onInk` sections: heading, eyebrow, intro and links are all light on Ink, never Ink on Ink. Pinned in tasks 4 and 11.
4. Lists with 1 item and with an odd count: no stray divider after the last reason, no arrow after the last step, no broken grid row. Pinned in tasks 6, 7, 9.
5. Keyboard focus in `TileGrid`: the focus outline on each tile is not clipped by the grid's border or gap. Pinned in task 3.

## Amendments after board review (2026-11-16)

The context-manager compared every component with the Home board. The user approved fixing all conflicts. Where this section disagrees with a task or the spec, this section wins. Exact board values and token mappings are in `/private/tmp/claude-501/-Users-adamhopkins-Documents-1-Repos-1-personal-Pixelhop/7d21dd2f-bd84-45b2-a120-a3ef43905118/scratchpad/organisms-context/board-specs/<Component>.md`, conflicts in its `README.md`. Use only the project's tokens (`space-*`, `type-*`, `text-*`, `shadow-*`, colour tokens, `max-w-content`). Name any new variant option from the variant naming table in `docs/agents/atomic-design.md`; if no name fits, stop and report rather than inventing one.

- **SectionLayout:** drop `layout` (Why Pixelhop is stacked on the board). `spacing.sm` = `pt-space-l pb-space-2xl md:pt-space-2xl md:pb-space-3xl`. Spread `...rest` after the default `aria-labelledby={title ? headingId : undefined}` so Hero and CallToAction can pass their own.
- **HeadingGroup:** root gap `gap-space-s` (board 16px).
- **Container:** not an exception to the no-layout-width rule beyond `mx-auto` + max width + gutter; keep `w-full`.
- **ActionRow:** hero gaps (28px row, 48px column, nearest `space-*`). `content` slot gets `type-body-lg`, no max width. Mobile: actions full width via `max-md:*:basis-full`, not `*:flex-1`.
- **TileGrid:** title `font-heading text-body-lg leading-[1.05] uppercase`. Padding `px-space-s py-space-l` instead of min-height. Shadow `shadow-md`.
- **Hero:** h1 `size="display"`, intro `type-body-lg` (1 to 2px off the board, accepted).
- **ReasonList:** stacked. Keep the divider after the last item (board). Review focus 4 no longer applies to ReasonList.
- **ServiceGrid:** 2 columns at desktop, 1 on mobile, via an auto-fit grid (`grid-cols-[repeat(auto-fit,minmax(min(100%,27.5rem),1fr))]`), not 4.
- **ProcessStepList:** arrows are their own `aria-hidden` `li` between steps, so steps stay equal width. ProcessStep gains a yellow `variant` option for the highlighted last step (board step 04); Home passes it on the last item.
- **Shadow room:** pad list containers so card shadows aren't clipped: ServiceGrid 6px, ProcessStepList 8px, ProjectList 10px, QuoteBlock 10px (nearest tokens or Tailwind spacing).
- **ProjectList:** the card keeps ProjectCard's default (ink media); `accentBlue` is only the section bg. Footer link wrapped `self-start`.
- **Tag:** add a `case` axis (`upper` default, `sentence`) as on Sticker. Board card tags are sentence case; foundations examples use `sentence`.
- **Testimonial:** add the board's 48px pink avatar square (`aria-hidden`) and the row caption (avatar + name/business); match board padding and quote glyph size.
- **Button:** add an `onInk` `variant` (paper border, yellow 10px shadow, yellow hover/active shadow as the board's `.px-btn-dark`) and, if the board's 19 to 27px CTA text doesn't match an existing `size`, a larger `size` option named per the table. CallToAction's foundations example uses it.
- **CallToAction:** renders its own HeadingGroup inside ActionRow (spec exception). Body gap drift on Why Pixelhop accepted.
- Verify in the browser that arbitrary sizes (`max-w-160`, `max-w-250`, `min-w-240`, `basis-105`, `max-w-120`, `leading-[1.05]`) generate, and that `useId` works in the Server Component rendering SectionLayout.

---

### Task 1: Container atom

**Files:**

- Create: `src/components/_atoms/Container/Container.tsx`, `Container.variants.ts`, `index.ts`
- Modify: `src/app/foundations/page.tsx`

**Interfaces:**

- Produces: `Container<C extends ElementType = 'div'>(props: TContainerProps<C>)`, `TContainerProps<C> = TPolymorphicProps<C, TContainerVariants>`. Variants: `variant: { primary: '' }`, `width: { content: 'max-w-content', site: 'max-w-site' }`. Defaults `primary` / `content`. Base `mx-auto w-full px-space-s-xl`.

- [ ] **Step 1:** Write the recipe and component following `Tag.tsx` (polymorphic, `as ?? 'div'`, spread `...rest`).
- [ ] **Step 2:** Add a "Container" section to `/foundations` showing `content` and `site` with a dashed outline on a child so the width is visible.
- [ ] **Step 3:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 4:** Commit `feat(atoms): add Container`.

### Task 2: ActionRow molecule

**Files:**

- Create: `src/components/_molecules/ActionRow/ActionRow.tsx`, `ActionRow.variants.ts`, `index.ts`
- Modify: `src/app/foundations/page.tsx`

**Interfaces:**

- Produces: `ActionRow(props: IActionRowProps)`, `IActionRowProps extends TActionRowVariants, TWithoutClassName<ComponentPropsWithoutRef<'div'>> { actions: ReactNode }`. Slots: `root`, `content`, `actions`. `variant: { primary }`.

- [ ] **Step 1:** Build it: root `div` flex, wrap, `items-end justify-between`, gaps from the hero intro row (28px row, 48px column). `content` grows (board `flex: 1 1 420px`). `actions` is a flex-wrap row (18px gap). Below `md`, `actions` is full width and each child grows (`*:flex-1`), as on the mobile board.
- [ ] **Step 2:** Foundations: one example with a paragraph and 2 Buttons; one with a long paragraph.
- [ ] **Step 3:** `pnpm typecheck && pnpm lint`; check 390px: buttons full width under the text.
- [ ] **Step 4:** Commit `feat(molecules): add ActionRow`.

### Task 3: TileGrid molecule

**Files:**

- Create: `src/components/_molecules/TileGrid/TileGrid.tsx`, `TileGrid.variants.ts`, `index.ts`
- Modify: `src/app/foundations/page.tsx`

**Interfaces:**

- Produces: `TileGrid(props: ITileGridProps)`, `ITileGridProps extends TWithoutClassName<ComponentPropsWithoutRef<'ul'>> { items: ITileGridItem[] }`, `ITileGridItem { number: string; title: string; href: string; variant?: TTileGridVariants['variant'] }`. Slots `root`, `tile`, `number`, `title`. `variant` (per tile): `primary` (`bg-primary text-ink`), `accentBlue`, `accentPink`, `secondary` (`bg-surface`). Export `ITileGridItem` from `index.ts`.

- [ ] **Step 1:** `ul`: grid 2 columns, `md:` 4 columns, `gap-0.75` with `bg-ink` showing through, `border-3 border-ink shadow-md` (board 8px). Each `li` > next/link `Link` (`tile` slot) as flex column `justify-between`, padding instead of the board's 160px min-height (per the sizing rule), hover `-translate-y-0.5` with `motion-reduce:transform-none`. `number` `type-small font-bold`; `title` heading font uppercase at the board's fluid 18 to 26px (nearest `type-*`/`text-*` that fits). Map items with `ListRenderer`, key by `href`.
- [ ] **Step 2:** Foundations: the 4 Home tiles (yellow, blue, pink, paper) plus a second grid with a long title ("Branding, rebrands and everything in between").
- [ ] **Step 3:** `pnpm typecheck && pnpm lint`; tab through the tiles: the focus outline shows in full (Review focus 5). 390px: 2×2, no overflow.
- [ ] **Step 4:** Commit `feat(molecules): add TileGrid`.

### Task 4: SectionLayout organism

**Files:**

- Create: `src/components/_organisms/SectionLayout/SectionLayout.tsx`, `SectionLayout.variants.ts`, `index.ts`
- Modify: `src/components/_molecules/HeadingGroup/HeadingGroup.tsx` (add `headingId?: string`, passed to `Heading` as `id`)
- Modify: `src/app/foundations/page.tsx`

**Interfaces:**

- Consumes: `Container` (task 1), `HeadingGroup` (`eyebrow`, `intro`, `headingAs`, `size`, `variant`, new `headingId`, `children` = title).
- Produces: `SectionLayout(props: ISectionLayoutProps)`:

  ```ts
  interface ISectionLayoutProps
    extends
      TSectionLayoutVariants,
      TWithoutClassName<Omit<ComponentPropsWithoutRef<'section'>, 'title'>> {
    eyebrow?: string;
    title?: ReactNode;
    intro?: string;
    headingAs?: IHeadingGroupProps['headingAs'];
    size?: IHeadingGroupProps['size'];
    action?: ReactNode;
  }
  ```

  Variants: `variant: { primary: bg-surface text-ink, onPrimary: bg-primary text-ink, accentBlue: bg-accent-blue text-ink, accentPink: bg-accent-pink text-ink, onInk: bg-ink text-surface }`, `spacing: { md: py-space-2xl-3xl, sm: <board-derived smaller pair>, none }`, `flush: { top: pt-0 }` (wins over `spacing`), `layout: { stacked, split }`. Defaults `primary` / `md` / `stacked`. Slots `root`, `inner`, `header`, `action`, `body`. Root has `border-b-3 border-ink` (in every `variant` option).
  Other organisms pass `eyebrow`, `title`, `intro`, `action`, `variant` straight through.

- [ ] **Step 1:** Add `headingId` to `HeadingGroup` (prop → `<Heading id={headingId}>`).
- [ ] **Step 2:** Build `SectionLayout`: `section` > `Container` (`inner` slot) > header row (HeadingGroup + `action`) and `body`. Only render the header when `title` is set. `const headingId = useId()`; set `aria-labelledby={headingId}` on the `section` when `title` is set. HeadingGroup `variant` is `onInk` when the section `variant` is `onInk`, else `primary`. `stacked`: header above body, gap from the board (48px → nearest `space-*`); header row flex wrap `justify-between items-end`. `split`: `md:` 2-column grid, header left (board `flex: 1 1 …`), body right, as Why Pixelhop.
- [ ] **Step 3:** Foundations (full-bleed area): one SectionLayout per `variant`, one `split`, one with `action` (a TextLink), one `spacing="sm"`, one `flush="top"`, one with a long title. `onInk` example has an eyebrow and intro.
- [ ] **Step 4:** `pnpm typecheck && pnpm lint`. In devtools' accessibility tree each titled section is a `region` named only by its heading (Review focus 1). `onInk` text is all light (Review focus 3). If `useId` errors in a Server Component, stop and report rather than adding `'use client'`.
- [ ] **Step 5:** Commit `feat(organisms): add SectionLayout`.

### Task 5: Hero

**Files:**

- Create: `src/components/_organisms/Hero/Hero.tsx`, `Hero.variants.ts`, `index.ts`
- Modify: `src/app/foundations/page.tsx`

**Interfaces:**

- Consumes: `SectionLayout`, `ActionRow`, `TileGrid` (`ITileGridItem`), `Sticker`, `Heading`.
- Produces: `Hero(props: IHeroProps)`, `IHeroProps extends THeroVariants, TWithoutClassName<Omit<ComponentPropsWithoutRef<'section'>, 'title'>> { label?: string; title: ReactNode; intro?: string; actions?: ReactNode; tiles?: ITileGridItem[] }`.

- [ ] **Step 1:** Render `SectionLayout` with no `title` and its own content: Sticker (`variant="secondary"`, `tilt="left"`) + `Heading as="h1" size="display"` (stacked, gap 28px), then `ActionRow` (intro `p` `type-body-lg`, `actions`), then `TileGrid` when `tiles` is set. Section `aria-labelledby` points to the h1 (`useId`). Hero padding from the board (80/96px desktop, 40/64 mobile) via `SectionLayout` `spacing` or `flush` where it matches, else note the gap.
- [ ] **Step 2:** Foundations: the Home hero copy with `<Highlight>Built fast.</Highlight>`, 2 Buttons, 4 tiles. A second Hero with only `title`.
- [ ] **Step 3:** `pnpm typecheck && pnpm lint`; compare with the board at 1440 and 390.
- [ ] **Step 4:** Commit `feat(organisms): add Hero`.

### Task 6: ReasonList

**Files:**

- Create: `src/components/_organisms/ReasonList/ReasonList.tsx`, `ReasonList.variants.ts`, `index.ts`
- Modify: `src/app/foundations/page.tsx`

**Interfaces:**

- Produces: `ReasonList(props: IReasonListProps)`, `IReasonListProps extends Omit<ISectionLayoutProps, 'layout' | 'children'> { items: IReasonItemProps[] }`.

- [ ] **Step 1:** `SectionLayout layout="split"`, body is an `ol` with `border-t-3 border-ink`; each `li` has `border-b-3 border-ink` (board) and holds `<ReasonItem {...item} />`. Key by `item.title`.
- [ ] **Step 2:** Foundations: `variant="onPrimary"`, the 4 Home reasons; a second list with 1 item (Review focus 4).
- [ ] **Step 3:** `pnpm typecheck && pnpm lint`; check against the board.
- [ ] **Step 4:** Commit `feat(organisms): add ReasonList`.

### Task 7: ServiceGrid

**Files:**

- Create: `src/components/_organisms/ServiceGrid/ServiceGrid.tsx`, `ServiceGrid.variants.ts`, `index.ts`
- Create: `src/app/foundations/ServiceGridShowcase.tsx` (`'use client'`)
- Modify: `src/app/foundations/page.tsx`

**Interfaces:**

- Produces: `ServiceGrid<T>(props: IServiceGridProps<T>)`, `IServiceGridProps<T> extends Omit<ISectionLayoutProps, 'layout' | 'children'>, Pick<TListRendererProps<T>, 'items' | 'render' | 'getId'>`.

- [ ] **Step 1:** Body is a `ul` grid: 1 column, `sm:` 2, `lg:` 4, gap from the board. Each `li` wraps `render(...)` output via `ListRenderer`.
- [ ] **Step 2:** Showcase: the 4 Home services as `ServiceCard as={Link}` with "See all services" `TextLink` in `action`; a second grid with 3 items (Review focus 4).
- [ ] **Step 3:** `pnpm typecheck && pnpm lint`; check 4 → 2 → 1 columns.
- [ ] **Step 4:** Commit `feat(organisms): add ServiceGrid`.

### Task 8: ProjectList

**Files:**

- Create: `src/components/_organisms/ProjectList/ProjectList.tsx`, `ProjectList.variants.ts`, `index.ts`
- Modify: `src/app/foundations/ProjectCardShowcase.tsx` (add the ProjectList example) and `page.tsx` if needed

**Interfaces:**

- Produces: `ProjectList<T>(props: IProjectListProps<T>)`, `IProjectListProps<T> extends Omit<ISectionLayoutProps, 'layout' | 'children'>, Pick<TListRendererProps<T>, 'items' | 'render' | 'getId'> { footer?: ReactNode }`.

- [ ] **Step 1:** Body: `ul` (1 column; one card is full width as on the board), each `li` holds `render(...)`, then `footer` below the list.
- [ ] **Step 2:** Showcase: `variant="accentBlue"`, one ProjectCard as on Home with sticker "Launching soon", footer `TextLink` "See all work".
- [ ] **Step 3:** `pnpm typecheck && pnpm lint`; board check.
- [ ] **Step 4:** Commit `feat(organisms): add ProjectList`.

### Task 9: ProcessStepList

**Files:**

- Create: `src/components/_organisms/ProcessStepList/ProcessStepList.tsx`, `ProcessStepList.variants.ts`, `index.ts`
- Modify: `src/app/foundations/page.tsx`

**Interfaces:**

- Produces: `ProcessStepList(props: IProcessStepListProps)`, `IProcessStepListProps extends Omit<ISectionLayoutProps, 'layout' | 'children'> { items: IProcessStepProps[] }`.

- [ ] **Step 1:** Body is a scroll box (`overflow-x-auto` at `md:`) holding an `ol`: column on mobile, `md:` row with `min-w-240` (board 960px strip). Each `li` holds `<ProcessStep {...item} />` and, unless last, an `aria-hidden` `<Icon name="process-arrow" />` after it, padded 12px sideways on desktop, 14px vertical and rotated 90° on mobile. Steps stretch to equal height.
- [ ] **Step 2:** Foundations: 4 Home steps with the "Fast turnaround: chat to launch in [X] weeks" `Sticker` in `action`; a second list with 2 items.
- [ ] **Step 3:** `pnpm typecheck && pnpm lint`; no arrow after the last step; at 768px the strip scrolls inside its box, not the page (Review focus 2, 4).
- [ ] **Step 4:** Commit `feat(organisms): add ProcessStepList`.

### Task 10: QuoteBlock

**Files:**

- Create: `src/components/_organisms/QuoteBlock/QuoteBlock.tsx`, `QuoteBlock.variants.ts`, `index.ts`
- Modify: `src/app/foundations/page.tsx`

**Interfaces:**

- Produces: `QuoteBlock(props: IQuoteBlockProps)`, `IQuoteBlockProps extends Omit<ISectionLayoutProps, 'layout'>` (`children` is the quote, usually a `Testimonial`).

- [ ] **Step 1:** Body wraps `children` in a `div` capped at the board's 1000px (`max-w-250`).
- [ ] **Step 2:** Foundations: `variant="accentPink"` with the Home Testimonial and a second with a long quote.
- [ ] **Step 3:** `pnpm typecheck && pnpm lint`; board check.
- [ ] **Step 4:** Commit `feat(organisms): add QuoteBlock`.

### Task 11: CallToAction

**Files:**

- Create: `src/components/_organisms/CallToAction/CallToAction.tsx`, `CallToAction.variants.ts`, `index.ts`
- Modify: `src/app/foundations/page.tsx`

**Interfaces:**

- Consumes: `SectionLayout`, `ActionRow`, `HeadingGroup`.
- Produces: `CallToAction(props: ICallToActionProps)`, `ICallToActionProps extends Omit<ISectionLayoutProps, 'layout' | 'action' | 'variant'> { actions: ReactNode }` (`children` renders under `actions`, e.g. the email line).

- [ ] **Step 1:** `SectionLayout variant="onInk"` with no `title`; body is `ActionRow` with `HeadingGroup` (`variant="onInk"`, `size="display"`, `headingId` from `useId`, eyebrow / title / intro) on the left and `actions` + `children` stacked (16px gap) on the right. Section `aria-labelledby` = that heading id.
- [ ] **Step 2:** Foundations: Home copy with `<Highlight>Let's talk.</Highlight>`, a Button "Start your project", and "Prefer email? <TextLink>hello@pixelhop.example</TextLink>".
- [ ] **Step 3:** `pnpm typecheck && pnpm lint`; all text light on Ink, button and link focus visible (Review focus 3).
- [ ] **Step 4:** Commit `feat(organisms): add CallToAction`.

### Task 12: Docs and final checks

**Files:**

- Modify: `docs/agents/atomic-design.md`

- [ ] **Step 1:** Under Rules, add: "Organisms take section headings as `eyebrow` / `title` / `intro` props and forward them to `SectionLayout`, the shared section shell."
- [ ] **Step 2:** Run `pnpm typecheck && pnpm lint && pnpm test`. Expected: all pass.
- [ ] **Step 3:** Visual pass of every organism on `/foundations` at 1440, 768 and 390 against the Home board. No horizontal page scroll at 320px.
- [ ] **Step 4:** Commit `docs(agents): note SectionLayout heading props`.
