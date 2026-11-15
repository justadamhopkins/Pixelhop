# Molecules implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the `Card` and `SiteLogo` atoms and the 10 molecules from the molecules spec, each shown on `/foundations`.

**Architecture:** Two new atoms in `src/components/_atoms/`, then one folder per molecule in `src/components/_molecules/<Name>/` with a class recipe in `<Name>.variants.ts`. Molecules compose atoms only. Cards sit on the `Card` atom; images come in as `children` so pages use next/image directly. `/foundations` is the design system page: each task adds its component's section there.

**Tech stack:** Next.js 16, React 19, Tailwind 4, `@lynstack/class-recipe` (via `@libs/classRecipe/recipe`), next/link, next/image.

**Spec:** `docs/superpowers/specs/2026-11-15-molecules-design.md`

## Global constraints

- No tests and no stories (spec, Verification). Each task verifies with `pnpm typecheck`, `pnpm lint` and a visual check of `/foundations` (`pnpm dev`, https://pixelhop.localhost/foundations). The last task also runs `pnpm test`.
- Work on the existing branch `feat/molecules`.
- Folder: `<Name>.tsx`, `<Name>.variants.ts`, `index.ts`. `<Name>.variants.ts` exports `<name>Variants` and `T<Name>Variants = VariantsOf<typeof <name>Variants>`. `index.ts` exports the component and its props type.
- Import `cva` / `sva` / `cx` from `@libs/classRecipe/recipe`. `VariantsOf` is the only direct `@lynstack/class-recipe` import.
- Every recipe has `variant` with a `primary` option in `defaultVariants`. No colours in `base`: they live in `primary` and every sibling option.
- No `className` prop anywhere. Native props via `TWithoutClassName<ComponentPropsWithoutRef<'…'>>` (`@typings/utils`) or `TPolymorphicProps` (`@typings/polymorphic`). Never hand-write `children: ReactNode`.
- Props: `interface I<Name>Props` for plain components, `type T<Name>Props<C>` for polymorphic ones.
- Molecules import atoms only (`@atoms/<Name>`), never another molecule. Import molecules with `@molecules/<Name>`.
- Internal spacing only: no margin, positioning or layout width. Size with padding; `min-w-*` floors only. Fluid spacing tokens are `space-*` (`p-space-m`).
- All copy through props or `children`. Booleans `is` / `has`.
- No compound components. No component renders an `li`.
- Card headings: `<Heading as="h3" size="h3">`.
- Text sizes: only the `type-*` utilities and `text-display|h2|h3|body-lg|body|small` exist (Tailwind's `text-lg` etc. are reset).
- Conventional commits ending with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Board source: the canvas at https://claude.ai/artifact/U1aHvG5GJgDdsit8VDUwtN (Components, Home, Work, Services, About boards). Exact paddings and gaps come from there, converted to padding per `docs/agents/atomic-design.md`.

## Review focus

No tests, so each risk is pinned by an example on `/foundations` in the owning task.

1. Whole-card links (`ServiceCard`, `ProjectCard` with `as={Link}`): the DOM has exactly one `a` per card and no nested interactive element. Pinned in tasks 9 and 10.
2. `<Image fill>` inside `ProjectCard` and `TeamMember`: no next/image console warning about a static parent or zero height, at 320px and 1440px. Pinned in tasks 10 and 12.
3. Long content at 320px: a long title, name, role or intro wraps without overflowing the card or clipping. Pinned in tasks 5, 9, 10, 12 with a deliberately long example.
4. Keyboard focus on cards and `IconButton`: the `:focus-visible` outline (3px, 4px offset) shows in full and is not clipped by `overflow-hidden`. Pinned in tasks 1, 3, 10.
5. Reduced motion: the `Card` hover lift is instant with `prefers-reduced-motion: reduce`. Pinned in task 1.

## Amendments after board review (2026-11-15)

The context-manager compared every component with the boards. The user approved these changes. Where this section and a task disagree, this section wins. Exact board values are in the context folder's `board-specs/<Component>.md`.

- **Task 1 Card:** base gains `relative`.
- **Task 2 SiteLogo:** first add `size: { sm: 'size-9', md: 'size-10', lg: 'size-11' }` (default `md`) to the `mark` slot of `logoVariants` (move `size-10` out of `base`). `ISiteLogoProps` picks `layout` and `size` from `ILogoProps` and passes both through. Showcase all three sizes.
- **Task 3 IconButton:** `variant: { primary, secondary }`, default `primary`.
  - `primary`: `border-ink bg-primary text-ink shadow-sm`, with Button's movement `hover:translate-0.75 hover:shadow-xs active:translate-1 active:shadow-none` (check against the board's close button). Mobile menu close.
  - `secondary`: `border-ink bg-surface text-ink hover:bg-primary`, no shadow. Header menu toggle.
  - Showcase both, `menu` on `secondary`, `close` on `primary`.
- **Task 4 NavList:** `md` row gap `gap-2`. `lg` appends `<Icon name="arrow-right" />` after each label (NavLink `lg` lays out label and icon with `flex justify-between`). In `navLinkVariants`, add a compound variant for `size: 'lg'`: `aria-[current=page]:bg-primary` plus the mobile menu's padding from the board.
- **Task 5 HeadingGroup:** `children` is the title (no `title` prop). Showcase one title with `<Highlight>` around "Built fast.". Root gap from the boards (24 to 28px on heroes: `gap-space-m`).
- **Task 6 LinkGroup:** `list` gap 4px (`gap-1`), label to list 6px (`gap-1.5` on root).
- **Task 7 ReasonItem:** tile is `<Tile size="lg" variant="secondary" hasShadow>` (board: 60px Paper, `shadow-sm`; 64px is the nearest size). Row layout as on Home.
- **Task 8 ProcessStep:** root is `<Card size="md">` (a `div`), not a bare `div`. `detail` sits under a 2px Ink top rule (`border-t-2 border-ink pt-space-xs`). `variant: primary` only. Do NOT build the highlighted last step: its name is deferred to the user.
- **Task 9 ServiceCard:** cta `span` is underlined (`underline decoration-3 underline-offset-6`).
- **Task 10 ProjectCard:**
  - First, in `BrowserFrame`, add `hasUrlBar: { true: … }` that renders an empty bordered URL field after the dots (render it only when `hasUrlBar`). Match the featured board's bar (12px dots if the board's frame needs them, as a `hasUrlBar` compound).
  - `variant: { primary: { media: 'bg-ink' }, accentBlue: { media: 'bg-accent-blue' } }`, frame styling per board for each.
  - Frame gets the board's 10px yellow offset shadow from ProjectCard's own wrapper slot, not from BrowserFrame.
  - `compact` = the Components board's stacked card (blue media, sticker, arrow square, 6px shadow → Card `size="md"`).
  - Sticker top-left as on Home.
  - Showcase featured `primary` and `accentBlue`, and two compact cards.
- **Task 11 Testimonial:** quote in the `h3` size, body font, bold, as on the board. Sticker on the card's corner (Card is `relative`). No avatar square.
- **Task 12 TeamMember:** side by side below `md` (photo slot `basis-30 aspect-square shrink-0`), stacked from `md` (photo full width, `md:aspect-4/5`). This replaces "stacked by default" in Step 2.

---

### Task 1: Card atom

**Files:** Create `src/components/_atoms/Card/{Card.tsx,Card.variants.ts,index.ts}`. Modify `src/app/foundations/page.tsx`.

**Interfaces:**

- Produces: `Card`, `TCardProps<C extends ElementType = 'div'> = TPolymorphicProps<C, TCardVariants>`, `cardVariants`, `TCardVariants`.

- [ ] **Step 1: `cardVariants` (`cva`).**
  - Base: `relative flex flex-col border-3 transition`.
  - `variant: { primary: 'border-ink bg-surface shadow-ink' }`.
  - `size: { md: 'shadow-md', lg: 'shadow-lg' }`, default `md`.
  - `isInteractive: { true: 'hover:-translate-0.5 hover:shadow-lg' }`.
  - `hasPadding: { true: '' }`, default `true`. Compound variants: `{ size: 'md', hasPadding: true } → 'p-space-m'`, `{ size: 'lg', hasPadding: true } → 'p-space-l'`.
- [ ] **Step 2: `Card`.** Polymorphic, `const Component: ElementType = as ?? 'div'`, spreads `rest`, renders `children`. Same shape as `Tile.tsx`.
- [ ] **Step 3: `index.ts`** exports `Card`, `TCardProps`.
- [ ] **Step 4: "Card" section on `/foundations`.** `md` and `lg`; `hasPadding={false}`; `as={Link} href="/" isInteractive`; `as="figure"`.
- [ ] **Step 5: Verify.** `pnpm typecheck`, `pnpm lint` exit 0. Interactive card lifts 2px up-left and its shadow grows to 10px on hover; instant with reduced motion emulated; focus outline fully visible on Tab.
- [ ] **Step 6: Commit** `feat(atoms): add Card`.

### Task 2: SiteLogo atom

**Files:** Create `src/components/_atoms/SiteLogo/{SiteLogo.tsx,SiteLogo.variants.ts,index.ts}`. Modify `docs/agents/atomic-design.md`, `src/app/foundations/page.tsx`.

**Interfaces:**

- Consumes: `Logo`, `ILogoProps` from `@atoms/Logo`.
- Produces: `SiteLogo`, `ISiteLogoProps extends TSiteLogoVariants, Pick<ILogoProps, 'layout'>, TWithoutClassName<Omit<ComponentPropsWithoutRef<typeof Link>, 'href'>> { label: string; href?: string }`.

- [ ] **Step 1: `siteLogoVariants` (`cva`).** Base `inline-flex no-underline`. `variant: { primary: 'text-ink', onInk: 'text-surface' }`.
- [ ] **Step 2: `SiteLogo`.** Renders next/link `Link` with `href` (default `'/'`), `aria-label={label}`, and `<Logo label="" variant={variant} layout={layout} />` inside.
- [ ] **Step 3: `index.ts`** exports `SiteLogo`, `ISiteLogoProps`.
- [ ] **Step 4: Record the exception** in `docs/agents/atomic-design.md`, Rules, after "Atoms import no components": `Exception: \`SiteLogo\` imports \`Logo\` (agreed 2026-11-15).`
- [ ] **Step 5: "Site logo" section on `/foundations`.** `layout` full and mark; `variant="onInk"` on a `bg-ink` panel.
- [ ] **Step 6: Verify.** typecheck, lint. The link's accessible name is the `label` (DevTools accessibility pane); the inner logo is `aria-hidden`.
- [ ] **Step 7: Commit** `feat(atoms): add SiteLogo`.

### Task 3: IconButton

**Files:** Create `src/components/_molecules/IconButton/{IconButton.tsx,IconButton.variants.ts,index.ts}`. Modify `src/app/foundations/page.tsx`.

**Interfaces:**

- Consumes: `Icon`, `TIconName` from `@atoms/Icon`.
- Produces: `IconButton`, `IIconButtonProps extends TIconButtonVariants, TWithoutClassName<Omit<ComponentPropsWithoutRef<'button'>, 'children'>> { icon: TIconName; label: string }`.

- [ ] **Step 1: `iconButtonVariants` (`cva`).** Base `inline-flex items-center justify-center border-3 p-2.25 transition`. `variant: { primary: 'border-ink bg-surface text-ink hover:bg-primary' }`. Padding gives 48px with a 24px icon: (48 − 6 − 24) / 2 = 9px.
- [ ] **Step 2: `IconButton`.** Native `button`, `type="button"` unless passed, `aria-label={label}`, `<Icon name={icon} />` (Icon is `aria-hidden` without a label). Spread `rest` so `aria-expanded` / `aria-controls` pass through.
- [ ] **Step 3: `index.ts`** exports `IconButton`, `IIconButtonProps`.
- [ ] **Step 4: "Icon button" section on `/foundations`.** `menu` with `aria-expanded={false}`, `close`.
- [ ] **Step 5: Verify.** typecheck, lint. Measures 48×48; hover turns yellow; focus outline visible.
- [ ] **Step 6: Commit** `feat(molecules): add IconButton`.

### Task 4: NavList

**Files:** Create `src/components/_molecules/NavList/{NavList.tsx,NavList.variants.ts,index.ts}`. Modify `src/app/foundations/page.tsx`.

**Interfaces:**

- Consumes: `NavLink`, `TNavLinkVariants` from `@atoms/NavLink`.
- Produces: `NavList`, `INavListItem { href: string; label: string; isCurrent?: boolean }`, `INavListProps extends TNavListVariants, TWithoutClassName<Omit<ComponentPropsWithoutRef<'nav'>, 'children'>> { label: string; items: INavListItem[] }`.

- [ ] **Step 1: `navListVariants` (`sva`, slots `root`, `list`, `item`).** `size: { md: { list: 'flex flex-wrap gap-2' }, lg: { list: 'flex flex-col' , item: 'border-b-3' } }`, default `md`. `variant: { primary: { item: 'border-ink' } }`.
- [ ] **Step 2: `NavList`.** `<nav aria-label={label}>` > `ul` > `li` per item > `<NavLink as={Link} href size={size} isCurrent>`. Key by `href`.
- [ ] **Step 3: `index.ts`** exports `NavList`, `INavListProps`, `INavListItem`.
- [ ] **Step 4: "Nav list" section on `/foundations`.** Work / Services / About / Contact with Work current, at `md` and `lg`.
- [ ] **Step 5: Verify.** typecheck, lint. Current link has `aria-current="page"`; `lg` has Ink dividers between items.
- [ ] **Step 6: Commit** `feat(molecules): add NavList`.

### Task 5: HeadingGroup

**Files:** Create `src/components/_molecules/HeadingGroup/{HeadingGroup.tsx,HeadingGroup.variants.ts,index.ts}`. Modify `src/components/_atoms/Heading/Heading.variants.ts`, `src/app/foundations/page.tsx`.

**Interfaces:**

- Consumes: `Eyebrow`, `Heading`, `THeadingVariants`.
- Produces: `HeadingGroup`, `IHeadingGroupProps extends THeadingGroupVariants, TWithoutClassName<Omit<ComponentPropsWithoutRef<'hgroup'>, 'title'>> (`children` is the title) { eyebrow?: string; intro?: string; headingAs?: 'h1' | 'h2'; size?: 'display' | 'h2' }`.

- [ ] **Step 1: Heading gets an `onInk` colour.** `base.css` colours every `h1`–`h6` Ink, so the heading can't inherit. In `headingVariants`: `variant: { primary: 'text-ink', onInk: 'text-surface' }`.
- [ ] **Step 2: `headingGroupVariants` (`sva`, slots `root`, `intro`).** Base `root: 'flex flex-col gap-space-s'`, `intro: 'type-body-lg'`. `variant: { primary: { intro: 'text-ink' }, onInk: { intro: 'text-surface' } }`.
- [ ] **Step 3: `HeadingGroup`.** `<hgroup>`: `eyebrow && <Eyebrow as="p" variant={variant}>`, `<Heading as={headingAs ?? 'h2'} size={size ?? 'h2'} variant={variant}>`, `intro && <p>`.
- [ ] **Step 4: `index.ts`** exports `HeadingGroup`, `IHeadingGroupProps`.
- [ ] **Step 5: "Heading group" section on `/foundations`.** Section heading (`eyebrow="01 Why Pixelhop"`, "Four ways we're different"); hero (`headingAs="h1" size="display"` with intro — use `h2` in the showcase to keep one `h1` per page, and note it); `onInk` on `bg-ink`; one 40-word intro.
- [ ] **Step 6: Verify.** typecheck, lint. At 320px nothing overflows; on Ink all three parts are readable.
- [ ] **Step 7: Commit** `feat(molecules): add HeadingGroup`.

### Task 6: LinkGroup

**Files:** Create `src/components/_molecules/LinkGroup/{LinkGroup.tsx,LinkGroup.variants.ts,index.ts}`. Modify `src/app/foundations/page.tsx`.

**Interfaces:**

- Consumes: `TextLink`.
- Produces: `LinkGroup`, `ILinkGroupItem { href: string; label: string }`, `TLinkGroupProps<C extends ElementType = 'div'> = TPolymorphicProps<C, TLinkGroupVariants & { label: string; items: ILinkGroupItem[] }>`.

- [ ] **Step 1: `linkGroupVariants` (`sva`, slots `root`, `label`, `list`).** Base `root: 'flex flex-col gap-space-xs'`, `label: 'type-label'`, `list: 'flex flex-col gap-space-2xs'` (check gaps against the Home footer). `variant: { primary: { label: 'text-ink' } }`.
- [ ] **Step 2: `LinkGroup`.** Polymorphic root (default `div`), `<p>` label, `ul` > `li` > `<TextLink as={Link} href>`. Children are not accepted (`items` drives the list).
- [ ] **Step 3: `index.ts`** exports `LinkGroup`, `TLinkGroupProps`, `ILinkGroupItem`.
- [ ] **Step 4: "Link group" section on `/foundations`.** Pages column with `as="nav" aria-label="Footer"`; Contact column with a `mailto:` link.
- [ ] **Step 5: Verify.** typecheck, lint. The Pages group is a `nav` landmark; no headings added to the outline.
- [ ] **Step 6: Commit** `feat(molecules): add LinkGroup`.

### Task 7: ReasonItem

**Files:** Create `src/components/_molecules/ReasonItem/{ReasonItem.tsx,ReasonItem.variants.ts,index.ts}`. Modify `src/app/foundations/page.tsx`.

**Interfaces:**

- Consumes: `Tile`, `Icon`, `Heading`.
- Produces: `ReasonItem`, `TReasonIcon = Extract<TIconName, 'ai-native' | 'fast-turnaround' | 'direct-to-team' | 'attention-to-detail'>`, `IReasonItemProps extends TReasonItemVariants, TWithoutClassName<Omit<ComponentPropsWithoutRef<'div'>, 'title'>> { icon: TReasonIcon; title: string }` (`children` is the text).

- [ ] **Step 1: `reasonItemVariants` (`sva`, slots `root`, `body`, `text`).** `root: 'flex items-start gap-space-m'`, `body: 'flex flex-col gap-space-2xs'`, `text: 'type-body'`. `variant: { primary: { text: 'text-ink' } }`.
- [ ] **Step 2: `ReasonItem`.** `div` > `<Tile size="lg" variant="secondary" hasShadow><Icon name={icon} size="lg" /></Tile>`, body with `<Heading as="h3" size="h3">` and `<p>{children}</p>`. No border.
- [ ] **Step 3: `index.ts`** exports `ReasonItem`, `IReasonItemProps`.
- [ ] **Step 4: "Reason item" section on `/foundations`.** All four reasons inside an `<ol>` whose `li`s draw `border-b-3 border-ink`, as the organism will.
- [ ] **Step 5: Verify.** typecheck, lint. Matches the Home "Why Pixelhop" rows.
- [ ] **Step 6: Commit** `feat(molecules): add ReasonItem`.

### Task 8: ProcessStep

**Files:** Create `src/components/_molecules/ProcessStep/{ProcessStep.tsx,ProcessStep.variants.ts,index.ts}`. Modify `src/app/foundations/page.tsx`.

**Interfaces:**

- Consumes: `Tile`, `Heading`.
- Produces: `ProcessStep`, `IProcessStepProps extends TProcessStepVariants, TWithoutClassName<Omit<ComponentPropsWithoutRef<'div'>, 'title'>> { number: string; title: string; detail?: string }` (`children` is the summary).

- [ ] **Step 1: `processStepVariants` (`sva`, slots `root`, `number`, `text`, `detail`).** `root: 'flex flex-col gap-space-xs'`, `number: 'font-heading text-body'`, `text: 'type-body'`, `detail: 'type-small'`. `variant: { primary: { text: 'text-ink', detail: 'text-ink' } }`.
- [ ] **Step 2: `ProcessStep`.** `div` > `<Tile size="sm"><span className={number}>{number}</span></Tile>`, `<Heading as="h3" size="h3">`, `<p>{children}</p>`, `detail && <p>`. No arrow.
- [ ] **Step 3: `index.ts`** exports `ProcessStep`, `IProcessStepProps`.
- [ ] **Step 4: "Process step" section on `/foundations`.** Chat / Design / Build / Launch, one with `detail`.
- [ ] **Step 5: Verify.** typecheck, lint. Number tile is 44px.
- [ ] **Step 6: Commit** `feat(molecules): add ProcessStep`.

### Task 9: ServiceCard

**Files:** Create `src/components/_molecules/ServiceCard/{ServiceCard.tsx,ServiceCard.variants.ts,index.ts}`. Modify `src/app/foundations/page.tsx`.

**Interfaces:**

- Consumes: `Card`, `Tag`, `TTagVariants`, `Heading`, `Icon`.
- Produces: `ServiceCard`, `TServiceCardProps<C extends ElementType = 'div'> = TPolymorphicProps<C, TServiceCardVariants & { tag: string; tagVariant?: TTagVariants['variant']; number: string; title: string; ctaLabel: string }>` (`children` is the description).

- [ ] **Step 1: `serviceCardVariants` (`sva`, slots `header`, `number`, `text`, `cta`).** `header: 'flex items-center justify-between gap-space-xs'`, `number: 'font-heading text-body'`, `text: 'type-body'`, `cta: 'inline-flex items-center gap-2 font-bold max-md:hidden'`. `variant: { primary: { text: 'text-ink', cta: 'text-ink' } }`.
- [ ] **Step 2: `ServiceCard`.** `<Card as={as} size="md" isInteractive {...rest}>`: header (`<Tag variant={tagVariant}>`, number), `<Heading as="h3" size="h3">`, `<p>{children}</p>`, `<span>` cta with `<Icon name="arrow-right" size="sm" />`. The cta is never a link.
- [ ] **Step 3: `index.ts`** exports `ServiceCard`, `TServiceCardProps`.
- [ ] **Step 4: "Service card" section on `/foundations`.** The four Home services as `as={Link} href="/"`, all `tagVariant="accentGreen"` as on Home, plus one `accentPink` to show the prop; one with a long title.
- [ ] **Step 5: Verify.** typecheck, lint. One `a` per card in the DOM; cta hidden below `md`; long title wraps at 320px.
- [ ] **Step 6: Commit** `feat(molecules): add ServiceCard`.

### Task 10: ProjectCard

**Files:** Create `src/components/_molecules/ProjectCard/{ProjectCard.tsx,ProjectCard.variants.ts,index.ts}`, `src/app/foundations/placeholder.svg`. Modify `src/app/foundations/page.tsx`.

**Interfaces:**

- Consumes: `Card`, `BrowserFrame`, `Sticker`, `Tag`, `Heading`, `Tile`, `Icon`.
- Produces: `ProjectCard`, `TProjectCardProps<C extends ElementType = 'div'> = TPolymorphicProps<C, TProjectCardVariants & { tag: string; title: string; description?: string; meta?: string; sticker?: string; ctaLabel: string }>` (`children` is the screenshot).

- [ ] **Step 1: Placeholder image.** `placeholder.svg`: a 1600×1000 SVG, Paper fill with an Ink grid pattern. Used only on `/foundations`, imported statically and rendered with `unoptimized`.
- [ ] **Step 2: `projectCardVariants` (`sva`, slots `root`, `media`, `screen`, `body`, `meta`, `cta`).**
  - `root: 'relative grid md:grid-cols-[1.7fr_1fr]'` for `layout: featured`, single column for `compact`. `layout: { featured, compact }`, default `featured`.
  - `media: 'flex items-center justify-center p-space-m'` (featured `md:p-space-xl`); `screen: 'relative aspect-16/10 overflow-hidden'`; `body: 'flex flex-col justify-between gap-space-m p-space-m'` (featured `md:p-space-l`, and the 3px Ink edge against the media: `border-t-3` / `md:border-t-0 md:border-l-3`).
  - `variant: { primary: { media: 'bg-ink', body: 'border-ink', meta: 'text-ink', cta: 'text-ink' } }`.
  - Sticker sits top-left, rotated, as on the Home board (`top: 14px; left: 14px`): the card's own `relative` + an `absolute` sticker wrapper. This is positioning inside the component, not external layout.
- [ ] **Step 3: `ProjectCard`.** `<Card as={as} size="lg" isInteractive hasPadding={false} {...rest}>` > grid wrapper: media (`<BrowserFrame><div className={screen}>{children}</div></BrowserFrame>`), body (`<Tag>`, `<Heading as="h3" size="h3">`, `description && <p>`, `meta && <p>`, cta row: `<span>{ctaLabel}</span>` + `<Tile size="sm"><Icon name="arrow-up-right" size="sm" /></Tile>`), `sticker && <Sticker>`.
- [ ] **Step 4: `index.ts`** exports `ProjectCard`, `TProjectCardProps`.
- [ ] **Step 5: "Project card" section on `/foundations`.** Featured "Speech Hoppy" with sticker, meta and `as={Link} href="/"`, child `<Image src={placeholder} alt="Placeholder screenshot" fill sizes="(min-width: 48rem) 60vw, 100vw" unoptimized />`; two compact cards side by side; one with a long title.
- [ ] **Step 6: Verify.** typecheck, lint. One `a` per card; no next/image warnings in the console at 320px and 1440px; screenshot keeps 16 / 10; focus outline not clipped.
- [ ] **Step 7: Commit** `feat(molecules): add ProjectCard`.

### Task 11: Testimonial

**Files:** Create `src/components/_molecules/Testimonial/{Testimonial.tsx,Testimonial.variants.ts,index.ts}`. Modify `src/app/foundations/page.tsx`.

**Interfaces:**

- Consumes: `Card`, `Sticker`, `Icon`.
- Produces: `Testimonial`, `ITestimonialProps extends TTestimonialVariants, TWithoutClassName<ComponentPropsWithoutRef<'figure'>> { name: string; business: string; sticker?: string }` (`children` is the quote).

- [ ] **Step 1: `testimonialVariants` (`sva`, slots `quote`, `caption`, `business`).** `quote: 'font-body text-h3 font-bold leading-tight'`, `caption: 'flex flex-col'`, `business: 'type-small'`. `variant: { primary: { quote: 'text-ink', caption: 'text-ink' } }`.
- [ ] **Step 2: `Testimonial`.** `<Card as="figure" size="lg" {...rest}>`: `sticker && <Sticker>`, `<Icon name="quote" size="lg" />`, `<blockquote><p>{children}</p></blockquote>`, `<figcaption><b>{name}</b><span>{business}</span></figcaption>`. Not interactive.
- [ ] **Step 3: `index.ts`** exports `Testimonial`, `ITestimonialProps`.
- [ ] **Step 4: "Testimonial" section on `/foundations`.** The Home placeholder quote with `sticker="Sample quote"`.
- [ ] **Step 5: Verify.** typecheck, lint. Padding matches the Home board (`p-space-l` from Card `lg`; if the board's 28–56px reads clearly larger, note it in the commit and leave Card unchanged).
- [ ] **Step 6: Commit** `feat(molecules): add Testimonial`.

### Task 12: TeamMember

**Files:** Create `src/components/_molecules/TeamMember/{TeamMember.tsx,TeamMember.variants.ts,index.ts}`. Modify `src/app/foundations/page.tsx`.

**Interfaces:**

- Consumes: `Card`, `Heading`; the placeholder image from task 10.
- Produces: `TeamMember`, `ITeamMemberProps extends TTeamMemberVariants, TWithoutClassName<ComponentPropsWithoutRef<'div'>> { name: string; role: string }` (`children` is the photo).

- [ ] **Step 1: `teamMemberVariants`** exactly as the spec's TeamMember sketch (slots `photo`, `body`, `role`).
- [ ] **Step 2: `TeamMember`** exactly as the spec's sketch: `Card size="lg" hasPadding={false}`, photo frame, body with `h3` name and role `p`. The board's stacked vs side-by-side switch (`teamDir` on the About board): stacked by default; if the board shows side by side at desktop, add it with a `sm:`/`md:` breakpoint from the board.
- [ ] **Step 3: `index.ts`** exports `TeamMember`, `ITeamMemberProps`.
- [ ] **Step 4: "Team member" section on `/foundations`.** Three cards in a `ul` > `li` grid, each with `<Image src={placeholder} alt="" fill sizes="(min-width: 48rem) 33vw, 100vw" unoptimized />`; one with a long name and long role.
- [ ] **Step 5: Verify.** typecheck, lint. No next/image warnings; long name wraps at 320px; photo keeps 4 / 5.
- [ ] **Step 6: Commit** `feat(molecules): add TeamMember`.

### Task 13: Final check

- [ ] **Step 1:** `pnpm typecheck`, `pnpm lint`, `pnpm test` all exit 0.
- [ ] **Step 2:** `/foundations` at 320px and 1440px: no console errors, no horizontal scroll, every new section renders.
- [ ] **Step 3:** `grep -rn "className" src/components/_molecules/*/index.ts src/components/_molecules/*/*.tsx | grep -v "className={"` returns nothing (no `className` prop leaks into an API).
- [ ] **Step 4:** `grep -rn "@molecules/" src/components/_molecules` returns nothing (no molecule imports a molecule).
- [ ] **Step 5: Commit** any fixes as `fix(molecules): …`.
