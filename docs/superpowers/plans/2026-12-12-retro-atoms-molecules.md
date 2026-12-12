# Retro v2 atoms and molecules implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the existing atoms and molecules on the `retro-*` tokens and build the missing non-form ones from the canvas boards, all shown on /foundations, in one open PR.

**Architecture:** Restyle in place. Each board item becomes a variant or compound part of an existing component, or a new component when nothing fits. Callers outside `_atoms`/`_molecules` get the minimum edits to compile.

**Tech stack:** Next.js 16, React, TypeScript, Tailwind 4, `@lynstack/class-recipe` (`cva`/`sva` via `@libs/classRecipe/recipe`).

**Spec:** `docs/superpowers/specs/2026-12-12-retro-atoms-molecules-design.md`

## Global constraints

- Read `docs/agents/atomic-design.md`, `docs/agents/class-recipe.md` and `docs/agents/coding-standards.md` before the first task. Their rules hold on every task.
- Touched components use only `retro-*` token classes: `bg-retro-*`, `text-retro-*`, `border-retro-*`, `type-retro-*`, `p-retro-*`/`gap-retro-*`, `rounded-retro-*`, `border-retro`/`border-retro-fine`, `focus-visible:focus-ring-retro` / `focus-ring-retro-on-ink`, `duration-retro-fast|base|slow`, `ease-retro-spring`. No v1 tokens (`bg-primary`, `type-body`, `p-space-*`, `shadow-*`) left in a touched recipe.
- Flat: no shadows.
- No fixed `w-*`/`h-*`/`size-*`/`max-h-*` on components. Size with padding: (height - borders - line height) / 2. Round shapes: padding + `aspect-square` + `rounded-retro-round`, a `min-w-*` floor if needed.
- `variant` is colour only, names from the fixed list (`primary`, `secondary`, `tertiary`, `on<Token>`, `accent<Colour>`, combos like `secondaryOnInk`). Other axes: `size`, `layout`, `is*`/`has*` booleans.
- No `className` prop. Recipe in `<Name>.variants.ts`, exports `<name>Variants` and `T<Name>Variants`.
- No external spacing (margin, positioning, layout width) on components.
- Content as props/children; no hard-coded copy (exception: `SkipLink`, which is core).
- Hover movement under `motion-safe:`. Board easing `cubic-bezier(.2,.9,.3,1.4)` = `ease-retro-spring`; `.15s` = `duration-retro-fast`, `.2s` = `duration-retro-base`, `.25s` = `duration-retro-slow`.
- Board 980px switch → Tailwind `lg`; 640px → `sm`.
- Out of scope: Input, Textarea, Label, Hint, Error message, Choice chip, Form note, Form field, Choice group, Error summary, Alert, Button busy state. No organism/template/feature restyle. NavPill not wired into the header.
- No tests or Storybook. Each task's check is `pnpm typecheck && pnpm lint` passing, plus the /foundations showcase rendering at https://pixelhop.localhost/foundations (or `pnpm next dev`) at 320px and 1440px.
- Commits: conventional, no Co-Authored-By or AI attribution lines.

## Board source

Values come from canvas `dabb42b3-c143-45ca-bd50-aedd3b228df3`. Read with the claude-artifacts `read_file` tool, `paths: ["project/Retro-atoms.dc.html", "project/Retro-molecules.dc.html", "project/Retro-molecules-2.dc.html"]`. Each board's `<helmet><style>` holds the CSS; each task names the board classes to copy values from. Board hex → token: `#F2E3C6` surface/on-ink, `#141414` ink, `#F3C24B` primary/accent-yellow, `#EE8FAE` accent-pink/highlight, `#5BA897` accent-green, `#7C8FD6` accent-blue, `#EB7A33` accent-orange. Board px → nearest spacing/radius token (4 3xs, 8 2xs, 12 xs, 16 s, 20 m, 24 l, 32 xl, 40 2xl, 56 3xl; radius 999 pill, 28 panel, 25 panel-inner, 18 card, 14 frame, 10 inner, 50% round). Values with no token (e.g. 14px padding, 22px) use the Tailwind default spacing scale (`px-3.5`, `px-5.5`).

## Review focus

1. Long content at 320px (a 40-character word in a title, a long email in a link): wraps, never overflows its box. Check each showcase with one long example (`wrap-anywhere` / `wrap-break-word` where text can be long).
2. Keyboard focus on ink backgrounds: every `onInk`/`secondaryOnInk` interactive uses `focus-ring-retro-on-ink`, so the ring is visible. Tab through /foundations.
3. Reduced motion: hover tilts, nudges and scales do nothing under `prefers-reduced-motion: reduce` (`motion-safe:`). Check with devtools emulation.
4. Text zoom 200%: round shapes stay round, nothing clips (padding sizing, no fixed dimensions).
5. Decorative parts (stickers, outline echoes, browser dots, letter tiles) are `aria-hidden`; the real word is in `VisuallyHidden` where the visual is letters.

Each task's showcase step includes the long-content and focus examples that apply.

---

### Task 1: Supporting atoms (Card, Heading, Eyebrow, Container)

The molecules sit on these, so they move first.

**Files:**

- Modify: `src/components/_atoms/Card/Card.variants.ts`
- Modify: `src/components/_atoms/Heading/Heading.variants.ts`
- Modify: `src/components/_atoms/Eyebrow/Eyebrow.variants.ts`
- Modify: `src/components/_atoms/Container/Container.variants.ts`
- Modify: callers that fail typecheck
- Modify: `src/app/foundations/page.tsx` (Heading, Eyebrow, Card sections)

**Interfaces:**

- Produces: `Heading` `size`: `displayXl | displayL | displayM | displayS | titleL | titleM | titleS` (maps 1:1 to `type-retro-*`), default `titleL`. `variant`: `primary` (ink), `onInk`.
- Produces: `Card` `variant` keeps its accent options mapped to `bg-retro-accent-*`, plus `accentInk`; `size` `md` → `p-retro-l`, `lg` → `p-retro-xl`; `rounded-retro-panel`, `border-retro`, no shadow. `isInteractive` hover: `motion-safe:hover:-rotate-[0.6deg]` with `duration-retro-base ease-retro-spring` (board `.rc-panel`).
- Produces: `Container` padding `px-retro-gutter`.

- [ ] **Step 1:** Rewrite the four recipes per Interfaces. Eyebrow: `type-retro-label-s`, `primary` ink, `onInk` `text-retro-primary`.
- [ ] **Step 2:** Run `pnpm typecheck`. Fix each Heading caller with the map `displayXl→displayXl`, `display→displayM`, `h2→titleL`, `h3→titleM`. Fix Card callers if any option was removed.
- [ ] **Step 3:** Update the /foundations Heading section to show all seven sizes, one with a 40-character word.
- [ ] **Step 4:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 5:** Commit: `feat: restyle card, heading, eyebrow and container on retro tokens`.

### Task 2: Button

**Files:**

- Modify: `src/components/_atoms/Button/Button.variants.ts`
- Modify: callers that fail typecheck (`src/app/foundations/page.tsx` uses `secondary`, `onInk`, `xl`)

**Interfaces:**

- Produces: `Button` `variant`: `primary` (yellow fill), `secondary` (outline, transparent), `accentInk` (ink fill, cream label), `onPrimary` (ink fill, yellow label), `secondaryOnInk` (cream stroke and label). `size`: `lg` | `md` | `sm`, default `lg`. Polymorphic, unchanged signature.

Board: `Retro-atoms`, classes `.at-btn`, `.at-l`, `.at-m`, `.at-s`, `.at-hov`, `.at-dis`, section "Button".

- [ ] **Step 1:** Rewrite the recipe. Base: `inline-flex min-w-24 items-center justify-center gap-2.5 rounded-retro-pill border-retro type-retro-label-m whitespace-nowrap` + `motion-safe:transition-transform duration-retro-fast ease-retro-spring motion-safe:hover:-rotate-2 motion-safe:hover:scale-103` + `disabled:border-dashed disabled:bg-transparent disabled:cursor-not-allowed disabled:rotate-0 disabled:scale-100` (also `aria-disabled:` equivalents). Sizes: `lg` `px-6 py-3.5`, `md` `px-5.5 py-3`, `sm` `px-5 py-2.5 gap-2 type-retro-label-s` (14px). Focus: `focus-visible:focus-ring-retro` on all but `secondaryOnInk`, which uses `focus-visible:focus-ring-retro-on-ink`.
- [ ] **Step 2:** Run `pnpm typecheck`. Fix callers: `onInk → secondaryOnInk` or `primary` (whichever matches the surface), `xl → lg`.
- [ ] **Step 3:** /foundations Button section: the five variants (on-ink ones on an ink panel), three sizes, disabled, and a pair "one filled, then outline" per the board's action-pair rule.
- [ ] **Step 4:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 5:** Commit: `feat: restyle button on retro tokens`.

### Task 3: IconButton (menu, close, Go)

**Files:**

- Modify: `src/components/_molecules/IconButton/IconButton.variants.ts`, `IconButton.tsx` (pass `size` through)

**Interfaces:**

- Produces: `IconButton` props unchanged (`icon: TIconName`, `label: string`, `variant`) plus `size`: `md` (44, icon 20) | `lg` (Go, 52), default `md`. `variant`: `primary` (yellow), `secondary` (cream fill, the Go look).

Board: `Retro-atoms` `.at-ib`; `.a-go` (Go, 52, cream fill, leans with its tile).

- [ ] **Step 1:** Recipe: `inline-flex aspect-square items-center justify-center rounded-retro-round border-retro border-retro-ink text-retro-ink focus-visible:focus-ring-retro` + the Button hover tilt. With a 20px icon: `md` `p-2.25` ((44-6-20)/2 = 9px), `lg` `p-3.25` ((52-6-20)/2 = 13px). Pass the icon size from `size` (check `Icon` `size` options).
- [ ] **Step 2:** /foundations: menu (`menu`, "Open menu"), close (`close`, "Close menu"), Go (`arrow-right`, `lg`, `secondary`).
- [ ] **Step 3:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 4:** Commit: `feat: restyle icon button and add go size`.

### Task 4: Links (NavLink, TextLink)

**Files:**

- Modify: `src/components/_atoms/NavLink/NavLink.variants.ts`
- Modify: `src/components/_atoms/TextLink/TextLink.variants.ts`

**Interfaces:**

- Produces: `NavLink` `size` `md` (nav link) | `lg` (menu link), `variant` `primary`. `md`: `type-retro-label-s py-2.5`, underline `decoration-3 underline-offset-5` on hover and on `aria-[current=page]`. `lg`: menu link from `Retro-molecules` "Menu link" (classes `.mn-list` area in `Retro-molecules`).
- Produces: `TextLink` `variant` `primary` | `onInk`; `size` `md` (body bold) | `sm` (Label S, footer link). Always underlined (3px, offset 5). Hover: `primary` → `bg-retro-primary`; `onInk` → cream text, hover `bg-retro-primary text-retro-ink`, focus `focus-ring-retro-on-ink`.

Board: `Retro-atoms` section "Links", classes `.at-ul`, `.rc-nav`.

- [ ] **Step 1:** Rewrite both recipes per Interfaces. Add `wrap-anywhere` to TextLink.
- [ ] **Step 2:** Run `pnpm typecheck`; fix callers if `size` defaults changed meaning.
- [ ] **Step 3:** /foundations: nav links with one `aria-current="page"`, menu links with Work current, text link, a long email text link at 320px, on-ink and footer links on an ink panel.
- [ ] **Step 4:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 5:** Commit: `feat: restyle nav link and text link on retro tokens`.

### Task 5: Tag, Highlight, Sticker

**Files:**

- Modify: `src/components/_atoms/Tag/Tag.variants.ts`
- Modify: `src/components/_atoms/Highlight/Highlight.variants.ts`, `Highlight.tsx` if `layout` is removed
- Modify: `src/components/_atoms/Sticker/Sticker.variants.ts`, `Sticker.tsx`
- Modify: `src/components/_molecules/Testimonial/Testimonial.tsx` (`tilt` prop changes)

**Interfaces:**

- Produces: `Tag` `variant` `primary` (cream fill) plus `accentGreen | accentBlue | accentPink`; `rounded-retro-pill border-retro px-3.5 py-1 type-retro-tag`. Drop `case` (board tags are always upper); fix callers.
- Produces: `Highlight` `variant` `primary` (pink, `bg-retro-highlight`), `rounded-retro-pill -rotate-2 box-decoration-clone` padding `px-[0.3em] py-[0.04em]` (board: 0.04/0.3/0.1em). Drop `layout` if only one shape remains; fix callers.
- Produces: `Sticker` `layout`: `stamp` (round, blue, -8deg) | `ring` (ring text, yellow and pink, -12deg) | `oval` (display text in an ellipse, 5deg); `variant` colour options per layout default. Renders `aria-hidden="true"` unless `isDecorative={false}`. Drop `tilt` and `case`.

Board: `Retro-atoms` sections "Tag and highlight", "Stickers"; classes `.p-tag`, `.q-stk` (oval), `.rc-ring`, `.p-stk`. Ring text: SVG `<textPath>` on a circle; text from children as a string prop is acceptable here (`children: string`).

- [ ] **Step 1:** Rewrite Tag and Highlight. Run `pnpm typecheck`; fix callers of `case`/`layout`.
- [ ] **Step 2:** Rewrite Sticker with the three layouts. Fix `Testimonial.tsx` and other callers.
- [ ] **Step 3:** /foundations: tags (four colours), highlight inside a display heading ("Built right."), each sticker layout.
- [ ] **Step 4:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 5:** Commit: `feat: restyle tag, highlight and sticker on retro tokens`.

### Task 6: BrowserFrame and BrowserSlot

**Files:**

- Modify: `src/components/_atoms/BrowserFrame/BrowserFrame.variants.ts`, `BrowserFrame.tsx`
- Create: `src/components/_atoms/BrowserSlot/BrowserSlot.tsx`, `BrowserSlot.variants.ts`, `index.ts`

**Interfaces:**

- Produces: `BrowserFrame` slots `root | bar | dot | body`: `rounded-retro-frame border-retro overflow-hidden bg-retro-surface`; bar `bg-retro-primary border-b-retro gap-1.5 px-3 py-2.25`; dots `border-retro-fine rounded-retro-round` sized by padding (`p-1.25`); body `aspect-3/2`. Drop `hasShadow`; keep `hasUrlBar` only if a caller uses it, else drop.
- Produces: `BrowserSlot` (`children` = the label, e.g. "Your site here"): same structure, dashed (`border-dashed`), no fill, `rotate-2`, body centres the label in `type-retro-label-m`. Dots `aria-hidden`. Props: `TWithoutClassName<ComponentPropsWithoutRef<'div'>>` + `TBrowserSlotVariants` (`variant` `primary`).

Board: `Retro-atoms` `.p-browser`, `.p-bar`, `.at-slot`, `.at-slot-bar`, `.at-slot-body`.

- [ ] **Step 1:** Restyle BrowserFrame; run `pnpm typecheck`, fix callers of dropped props.
- [ ] **Step 2:** Create BrowserSlot.
- [ ] **Step 3:** /foundations: frame with `placeholder.svg`, slot with "Your site here".
- [ ] **Step 4:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 5:** Commit: `feat: restyle browser frame and add browser slot`.

### Task 7: Display letters (Tile, OutlineDisplay)

**Files:**

- Modify: `src/components/_atoms/Tile/Tile.variants.ts`, `Tile.tsx`
- Create: `src/components/_atoms/OutlineDisplay/OutlineDisplay.tsx`, `OutlineDisplay.variants.ts`, `index.ts`

**Interfaces:**

- Produces: `Tile`: one letter cell, `type-retro-display-*` sized by `size` (`md` | `lg`), padding `py-[0.16em] pb-[0.1em]` and `px` so width comes from content, `variant` `primary` (cream) | `accentInk` (ink, for the bunny O). Remove `size-*` and `hasShadow`. Tiles are joined by the caller (TileGrid or a flex row with `divide-x-3`); the board's 18px outer radius belongs to the row.
- Produces: `OutlineDisplay` (`children: string`): renders `VisuallyHidden` with the word, then an `aria-hidden` stack of two outlined echoes (`text-transparent`, `-webkit-text-stroke` 1.5px ink via an arbitrary property `[-webkit-text-stroke:1.5px_var(--color-retro-ink)]`) and the solid word (cream fill, 3px ink stroke, `paint-order:stroke_fill`). `size` maps to `type-retro-display-*`.

Board: `Retro-atoms` section "Display letters", `.at-tl`, `.at-tl-r`, `.at-tl-bun`, `.at-vc`, `.at-vc-s`.

- [ ] **Step 1:** Restyle Tile; run `pnpm typecheck`, fix callers (`TileGrid`, foundations).
- [ ] **Step 2:** Create OutlineDisplay.
- [ ] **Step 3:** /foundations: tiles spelling "OUR" in a row, OutlineDisplay "About us".
- [ ] **Step 4:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 5:** Commit: `feat: restyle tile and add outline display`.

### Task 8: Placeholder, NumberBadge, Divider

**Files:**

- Create: `src/components/_atoms/Placeholder/{Placeholder.tsx,Placeholder.variants.ts,index.ts}`
- Create: `src/components/_atoms/NumberBadge/{NumberBadge.tsx,NumberBadge.variants.ts,index.ts}`
- Create: `src/components/_atoms/Divider/{Divider.tsx,Divider.variants.ts,index.ts}`

**Interfaces:**

- Produces: `Placeholder` (`children` = what's missing, e.g. "[Studio photo]"), `layout`: `block` (dashed 3px, `rounded-retro-card`, centred label) | `text` (dashed `rounded-retro-card`, `type-retro-small font-bold`, padding) | `image` (3:2, dashed, `rounded-retro-inner` inside a `rounded-retro-frame` frame). `variant` `primary`. Native `div` props.
- Produces: `NumberBadge` (`children` = numeral): `inline-grid aspect-square place-items-center rounded-retro-round border-retro bg-retro-surface font-retro-display font-black text-[1.0625rem]` padding so it lands at 44 ((44-6-17)/2 → `p-2.5`), `min-w-11`. `variant` `primary`.
- Produces: `Divider`: `<hr>` with `border-0 border-t-retro`, `variant` `primary` (ink) | `onInk` (cream). Native `hr` props.

Board: `Retro-atoms` sections "Slots and placeholders", "Badge and divider"; `.ds-dash`, `.at-num`.

- [ ] **Step 1:** Create the three atoms.
- [ ] **Step 2:** /foundations: each placeholder layout, badges 1 2 3, divider and divider on ink.
- [ ] **Step 3:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 4:** Commit: `feat: add placeholder, number badge and divider atoms`.

### Task 9: SkipLink, Logo, SiteLogo

**Files:**

- Create: `src/components/core/SkipLink/SkipLink.variants.ts`
- Modify: `src/components/core/SkipLink/SkipLink.tsx`
- Modify: `src/components/_atoms/Logo/Logo.variants.ts`, `src/components/_atoms/SiteLogo/SiteLogo.variants.ts`

**Interfaces:**

- Produces: `skipLinkVariants` (`variant` `primary`): the current visibility classes (`sr-only focus:not-sr-only focus:fixed …`) plus board `.at-skip`: ink fill, cream text and 3px cream stroke, pill, `px-5.5 py-3`, `type-retro-label-m`, `focus-ring-retro-on-ink`. Copy and `MAIN_CONTENT_ID` unchanged.
- Produces: Logo/SiteLogo colours on `text-retro-ink` / `text-retro-on-ink`; nav lockup is `layout="full"` (40px mark, 18px word), footer is `layout="wordmark"`. Mark unchanged.

Board: `Retro-atoms` sections "Skip link", "Logo".

- [ ] **Step 1:** Move SkipLink classes into the recipe and restyle.
- [ ] **Step 2:** Swap Logo/SiteLogo tokens.
- [ ] **Step 3:** /foundations: SkipLink shown focused (render a copy with a note "tab to see"), both logo layouts on cream and ink.
- [ ] **Step 4:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 5:** Commit: `feat: restyle skip link, logo and site logo on retro tokens`.

### Task 10: NavPill

**Files:**

- Create: `src/components/_molecules/NavPill/{NavPill.tsx,NavPill.variants.ts,index.ts}`
- Create: `src/components/_molecules/NavPill/components/{Links,Action}/…` (one folder per part, matching `ProjectCard/components`)
- Modify: `src/components/_molecules/NavList/NavList.variants.ts` (retro gap)

**Interfaces:**

- Consumes: `SiteLogo`, `NavList`, `NavLink` (`md`), `Button` (`sm`), `IconButton` (`md`).
- Produces: `<NavPill variant="primary" | "accentPink">` root: `nav` element, outlined pill (`flex items-center gap-retro-l rounded-retro-pill border-retro pl-1.5 pr-2 py-1.5`). Parts: `NavPill.Logo` (wraps children with the `border-r-retro pr-4.5` divider), `NavPill.Links` (children, `max-lg:hidden`, `grow`), `NavPill.Action` (children, `max-lg:hidden`), `NavPill.Menu` (children, `lg:hidden`). The caller passes `variant="accentPink"` when Contact is the current page. No routing logic inside.

Board: `Retro-molecules` "Nav pill", classes `.mo-nav`, `.mo-logo`, `.mo-navl`, `.mo-sbtn`; 640px tweaks in the atoms board's `@media (max-width:640px)` header rules.

- [ ] **Step 1:** Create NavPill and parts.
- [ ] **Step 2:** /foundations: current Work, current Contact (pink), and a 390px-wide example showing the menu button.
- [ ] **Step 3:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 4:** Commit: `feat: add nav pill molecule`.

### Task 11: ServiceCard and ProjectCard

**Files:**

- Modify: `src/components/_molecules/ServiceCard/**` (recipe and parts)
- Modify: `src/components/_molecules/ProjectCard/**` (recipe and parts)
- Modify: `src/app/foundations/ServiceCardShowcase.tsx`, `ProjectCardShowcase.tsx`

**Interfaces:**

- Consumes: `Card` (Task 1), `Heading` sizes (Task 1), `Tag`, `Sticker`, `BrowserFrame`, `IconButton` `lg` (Go).
- Produces: `ServiceCard` keeps its parts (`Header`, `Number`, `Title`, `Text`, `Cta`); add `ServiceCard.Art` (children, `grid grow place-items-center`, art rotated -4deg). Feature shape = a card containing `Art` with title `titleL`; regular/wide are grid placement by the caller (`ServiceGrid`), not props. `Cta` becomes the Go `IconButton`-styled corner per `.a-foot`/`.a-go`. Remove `isDecorative` only if the new design no longer needs it; otherwise keep.
- Produces: `ProjectCard` keeps its parts; restyle to `.b-card`/`.b-info`/`.b-stage`/`.b-br` (yellow info panel, pink stage, browser tilted 2deg straightening on hover, stage stacks on top below `lg`, sticker position per `.b-stk`).

Board: `Retro-molecules` "Service tile" (`.a-tile`, `.a-big`, `.a-wide`, `.a-art`, `.a-foot`, `.a-go`) and "Project card" (`.b-card`, `.b-info`, `.b-stage`, `.b-br`, `.b-stk`, `.mo-proj`).

- [ ] **Step 1:** Restyle ServiceCard, add `Art`. Run `pnpm typecheck`; fix callers.
- [ ] **Step 2:** Restyle ProjectCard. Run `pnpm typecheck`; fix callers.
- [ ] **Step 3:** Update both showcases: feature, regular and wide tiles in a grid; project card with a long title.
- [ ] **Step 4:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 5:** Commit: `feat: restyle service card and project card on retro tokens`.

### Task 12: ReasonItem, ProcessStep, Testimonial

**Files:**

- Modify: `src/components/_molecules/ReasonItem/**`, `ProcessStep/**`, `Testimonial/**`

**Interfaces:**

- Produces: `ReasonItem`: border-top 3px item, `gap-retro-xs`, title `titleS`, body `type-retro-body` (board `.mo-why li`; the green panel and two-column grid belong to the organism).
- Produces: `ProcessStep`: band row, name `type-retro-display-l`, text `type-retro-body-l font-bold` right-aligned (left below `sm`), hover adds 12px to left padding (`motion-safe:hover:pl-…`, `duration-retro-base ease-retro-spring`). Variants keep colour names.
- Produces: `Testimonial`: yellow panel `rounded-retro-panel`, pixel quote marks (`quote` icon), quote `type-retro-body-xl`, credit `type-retro-small`, oval `Sticker` top-right (`.q-stk`).

Board: `Retro-molecules` "Why item" (`.mo-why`), "Step band" (`.c-band`), "Quote" (`.q-stk`, `.q-text`, `.q-cap`).

- [ ] **Step 1:** Restyle the three molecules. Run `pnpm typecheck`; fix callers.
- [ ] **Step 2:** Update their /foundations sections.
- [ ] **Step 3:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 4:** Commit: `feat: restyle reason item, process step and testimonial on retro tokens`.

### Task 13: ServiceDetail, CaseStudy, LinkGroup, ActionGroup

**Files:**

- Modify: `src/components/_molecules/ServiceDetail/**`, `CaseStudy/**`, `LinkGroup/**`
- Modify: `src/components/_atoms/ActionGroup/ActionGroup.variants.ts`
- Modify: `src/app/foundations/ServiceDetailShowcase.tsx`, `CaseStudyShowcase.tsx`

**Interfaces:**

- Produces: `ServiceDetail` add `layout`: `artStart` | `artEnd` (art left or right on `lg`, stacked on top below `lg`), per `.sv-row`, `.sv-art`, `.sv-text`. The list that alternates rows sets `layout` per item.
- Produces: `CaseStudy` parts unchanged; `Title` `displayM`, tag, one line (`.wk-info`); `Detail` is the board's Detail block: border-top 3px, title `titleM`, one paragraph.
- Produces: `LinkGroup` `variant` `primary` | `onInk` (Label S cream links, `TextLink` `onInk` `sm`).
- Produces: `ActionGroup` retro gap only.

Board: `Retro-molecules` "Service row" (`.sv-*`), `Retro-molecules-2` "Case study head", "Detail block" (`.wk-*`), "Footer nav".

- [ ] **Step 1:** Restyle the four. Run `pnpm typecheck`; fix callers (ServiceDetail list now passes `layout`).
- [ ] **Step 2:** Update showcases: two service rows alternating, case study with two details, footer nav on ink.
- [ ] **Step 3:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 4:** Commit: `feat: restyle service detail, case study, link group and action group`.

### Task 14: BrowserSlotCard, NextStep, ContactLine

**Files:**

- Create: `src/components/_molecules/BrowserSlotCard/{BrowserSlotCard.tsx,BrowserSlotCard.variants.ts,index.ts,components/…}`
- Create: `src/components/_molecules/NextStep/{NextStep.tsx,NextStep.variants.ts,index.ts,components/…}`
- Create: `src/components/_molecules/ContactLine/{ContactLine.tsx,ContactLine.variants.ts,index.ts}`

**Interfaces:**

- Consumes: `BrowserSlot`, `NumberBadge`, `TextLink`, `Button`.
- Produces: `BrowserSlotCard` root (panel, `rounded-retro-panel border-retro`, grid info + stage, stacks below `lg`) with parts `BrowserSlotCard.Content` (children: heading + action), `BrowserSlotCard.Stage` (children: a `BrowserSlot`). Board "Browser slot card" (`.wk-next`, `.wk-slot*`, `.wk-stage`).
- Produces: `NextStep` root (`li`-friendly polymorphic, flex row, `gap-retro-s`) with parts `NextStep.Number` (wraps `NumberBadge`), `NextStep.Lead` (bold, `font-black`), `NextStep.Text`. Board "Next step" (`.ct-next`, `.ct-steps`, `.ct-num`).
- Produces: `ContactLine` (`p`, `type-retro-small font-semibold`, children: text + `TextLink`). Board "Contact line".

- [ ] **Step 1:** Create the three molecules.
- [ ] **Step 2:** /foundations: browser slot card ("Next launch: yours."), two next steps in an `ol`, contact line with a long email at 320px.
- [ ] **Step 3:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 4:** Commit: `feat: add browser slot card, next step and contact line molecules`.

### Task 15: Section head parts and token swap

**Files:**

- Modify: `src/components/_organisms/SectionLayout/**` (parts' recipes only)
- Modify: `src/components/_molecules/{Dialog,HeadRoom,TeamMember,TileGrid}/*.variants.ts`

**Interfaces:**

- Produces: SectionLayout `Header` per `.rc-head` (flex wrap, `items-end justify-between gap-retro-m`); `Title` `displayM`; `Intro` `type-retro-body font-bold text-right` (left below `sm`, `.rc-sub`). API unchanged.
- Produces: Dialog/HeadRoom/TeamMember/TileGrid with v1 classes replaced by the nearest `retro-*` token, shadows removed, no layout change. Dialog scrim `bg-retro-scrim`.

Board: `Retro-molecules` "Section head".

- [ ] **Step 1:** Restyle SectionLayout parts.
- [ ] **Step 2:** Token-swap the four molecules.
- [ ] **Step 3:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 4:** Commit: `refactor: move section head parts and remaining molecules to retro tokens`.

### Task 16: Final checks and PR

- [ ] **Step 1:** Run `grep -rnE "\b(bg|text|border)-(primary|surface|ink|accent-[a-z]+)\b|type-(body|h2|h3|label|display|small|tag|number|quote)\b|p[xy]?-space-|gap-space-|shadow-" src/components/_atoms src/components/_molecules src/components/core/SkipLink`. Expected: no matches (v1 tokens gone from touched components). Fix any.
- [ ] **Step 2:** Run `pnpm typecheck && pnpm lint && pnpm test`. Expected: all pass.
- [ ] **Step 3:** Walk /foundations at 320px and 1440px against the Review focus list. Fix issues.
- [ ] **Step 4:** Ask the user before pushing. Then open the PR with the `pr-create` skill against `main`.
