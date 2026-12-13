# Retro Header and Footer Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Move the site header, mobile menu and footer onto the retro design, with the bunny-teal mark as the Pixelhop logo.

**Architecture:** Restyle the existing layout-level features in `src/features/navigation` in place. `SiteHeader` composes the `NavPill` molecule. `OffcanvasMenu` colours its rows through new `NavListItem` variants. `SiteFooter` builds a tiled wordmark from `Tile` and `Logo`. The `Logo` atom's mark is redrawn as the bunny.

**Tech Stack:** Next.js 16, React, TypeScript, Tailwind 4, `@lynstack/class-recipe` (`cva`/`sva`), Base UI `Drawer`.

**Spec:** `docs/superpowers/specs/2026-12-13-retro-header-footer-design.md`

## Global Constraints

- No test files in this repo. Verify each task with `pnpm typecheck`, `pnpm lint` and, where it changes visuals, the browser (`pnpm dev` → https://pixelhop.localhost).
- No new organisms. No `'use client'` beyond `DesktopNav` and `OffcanvasMenu`.
- No email or socials in the header, menu or footer.
- Components never take `className`. `variant` is colour only; option names come from the list in `docs/agents/atomic-design.md`.
- Derive child variants with a module-level `as const satisfies Record<…>` map, not ternaries.
- Feature mapping goes in `transform<Thing>` functions above the component. Feature props are `I<Name>`, data types are `T<Name>`.
- Props are passed by name. Only spread `{...rest}` when there are more than 7 props.
- Colours: teal `#5BA897` is the `retro-accent-green` token, yellow is `retro-primary`/`retro-accent-yellow`, pink is `retro-accent-pink`, ink is `retro-ink`, cream is `retro-surface`/`retro-on-ink`.
- Commit messages end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

- **Long or extra menu links:** a fourth link cycles its row colour (yellow, pink, green, yellow). It must not be `undefined` → unstyled. The `transformMenuLinks` modulo pins this (Task 3).
- **Keyboard and focus on ink:** footer links and the footer logo need the on-ink focus ring, not the ink one, which can't be seen on ink. Check by tabbing in the browser (Task 4).
- **The current page in the menu and the pill:** `aria-current="page"` must still be set on `/work`, `/services` and `/about` in both menus after the refactor (Tasks 3 and 4).
- **Hide-on-scroll header without a border:** the sticky `HeadRoom` still needs a surface background so page content doesn't show through the pill's gaps (Task 2).
- **Screen-reader wordmark:** the tiled footer wordmark must read once as "Pixelhop", not letter by letter (Task 4).

---

### Task 1: Bunny mark in the `Logo` atom

**Files:**

- Modify: `src/components/_atoms/Logo/Logo.tsx`
- Modify: `src/components/_atoms/Logo/Logo.variants.ts`

**Interfaces:**

- Produces: `Logo` with an unchanged public API (`label`, `variant: 'primary' | 'onInk'`, `layout`, `size`). The slots become `root`, `mark`, `face`, `pixel`, `wordmark`, and `shadow` is removed.

- [ ] **Step 1:** In `Logo.tsx`, replace the mark's `<svg viewBox="0 0 40 40">` contents with the bunny from `src/components/_atoms/Icon/icons/bunny-teal.inline.svg`: `<circle cx={20} cy={20} r={18.5} strokeWidth={3} className={classNames.face} />` and `<path d="M14 9.5h3v9h-3zM23 9.5h3v9h-3zM11 18.5h18v3H11zM11 21.5h3v3h-3zM17 21.5h6v3h-6zM26 21.5h3v3h-3zM11 24.5h18v3H11zM14 27.5h12v3H14z" className={classNames.pixel} />`.
- [ ] **Step 2:** In `Logo.variants.ts`, drop the `shadow` slot. For both `primary` and `onInk`, set `face: 'fill-retro-accent-green stroke-retro-ink'` and `pixel: 'fill-retro-ink'`, and keep the different `root` text colours. Since `face` and `pixel` are now the same in every variant, move them to `base` (memory: a colour shared by every option may go in `base`).
- [ ] **Step 3:** Run `pnpm typecheck && pnpm lint`. Expected: both pass.
- [ ] **Step 4:** In the browser, open `/foundations` (Logo, SiteLogo and TileHero sections) and `/` (the Hero art). Expected: a teal bunny everywhere the stair mark was. The TileHero bunny tile shows the bunny on ink.
- [ ] **Step 5: Commit** `feat: make the bunny the logo mark`

### Task 2: Molecule variants for the menu rows, footer links and header

**Files:**

- Modify: `src/components/_atoms/NavLink/NavLink.variants.ts`
- Modify: `src/components/_molecules/NavList/components/NavListItem/NavListItem.variants.ts`
- Modify: `src/components/_molecules/NavList/components/NavListItem/NavListItem.tsx`
- Modify: `src/components/_molecules/NavList/NavList.tsx`
- Modify: `src/components/_molecules/HeadRoom/HeadRoom.variants.ts`

**Interfaces:**

- Produces: `TNavLinkVariants['variant']` = `'primary' | 'onInk'`.
- Produces: `TNavListItemVariants['variant']` = `'primary' | 'onInk' | 'accentYellow' | 'accentPink' | 'accentGreen'`.
- Produces: `INavListItem` = `{ href: string; label: string; isCurrent?: boolean; variant?: TNavListItemVariants['variant'] }`. The item's `variant` wins over the list's `variant`.

- [ ] **Step 1:** `NavLink.variants.ts`: add `onInk: 'text-retro-on-ink focus-visible:focus-ring-retro-on-ink'`.
- [ ] **Step 2:** `NavListItem.variants.ts`: options `primary: 'border-retro-ink'`, `onInk: 'border-retro-on-ink'`, `accentYellow: 'border-retro-ink bg-retro-accent-yellow'`, `accentPink: 'border-retro-ink bg-retro-accent-pink'`, `accentGreen: 'border-retro-ink bg-retro-accent-green'`.
- [ ] **Step 3:** `NavListItem.tsx`: add a module-level `NAV_LINK_VARIANT` map, `as const satisfies Record<NonNullable<TNavListItemVariants['variant']>, TNavLinkVariants['variant']>` (`onInk → 'onInk'`, every other option → `'primary'`). Pass `variant={NAV_LINK_VARIANT[variant ?? 'primary']}` to `NavLink`.
- [ ] **Step 4:** `NavList.tsx`: add `variant?` to `INavListItem`, and render `variant={item.variant ?? variant}`.
- [ ] **Step 5:** `HeadRoom.variants.ts`: `primary` becomes `'bg-retro-surface'` (drop `border-b-retro border-retro-ink`).
- [ ] **Step 6:** Run `pnpm typecheck && pnpm lint`. Expected: both pass. The `/foundations` NavList examples look unchanged.
- [ ] **Step 7: Commit** `feat: add nav row colours, on-ink nav links and borderless headroom`

### Task 3: Header in `NavPill` and coloured mobile menu

**Files:**

- Modify: `src/features/navigation/types.ts`, `src/features/navigation/definitions/main.ts`
- Modify: `src/features/navigation/components/SiteHeader/SiteHeader.tsx`
- Modify: `src/features/navigation/components/DesktopNav/DesktopNav.tsx`
- Modify: `src/features/navigation/components/OffcanvasMenu/OffcanvasMenu.tsx`

**Interfaces:**

- Consumes: `INavListItem.variant` and the `accent*` options (Task 2).
- Produces: `TNavigation` = `{ label: string; links: TNavigationLink[]; action: TNavigationLink; menuAction: TNavigationLink }`.

- [ ] **Step 1:** Data. Add `menuAction` to `TNavigation`. In `MAIN_NAVIGATION`, `action` becomes `{ label: 'Contact', href: '/contact' }`; add `menuAction: { label: 'Start your project', href: '/contact' }`.
- [ ] **Step 2:** `SiteHeader`: `HeadRoom > Container > <div className="py-retro-…">` (vertical padding to match the canvas's 24px) `> NavPill`, with children `NavPill.Logo` holding `SiteLogo label="Pixelhop home" layout="full"`, then `<DesktopNav navigation={navigation} />`, then `NavPill.Menu` holding `<OffcanvasMenu navigation={navigation} />`.
- [ ] **Step 3:** `DesktopNav` returns a fragment: `NavPill.Links` with `NavList size="md"` (unchanged items), then `NavPill.Action` with `Button as={Link} variant="primary" size="sm" href={action.href}`, whose content is `{action.label}` and `<Icon name="arrow-up-right" size="inherit" />`. Set `aria-current="page"` on the button when `pathname === action.href`. Remove the old wrapping `hidden … lg:flex` div, since `NavPill` handles the breakpoints.
- [ ] **Step 4:** `OffcanvasMenu`: remove the `lg:hidden` wrapper div around the trigger (`NavPill.Menu` hides it). Add a module-level `MENU_ROW_VARIANTS = ['accentYellow', 'accentPink', 'accentGreen'] as const`, and `const transformMenuLinks = (links: TNavigationLink[], pathname: string): INavListItem[]` that maps `transformNavigationLinks(links, pathname)` adding `variant: MENU_ROW_VARIANTS[index % MENU_ROW_VARIANTS.length]`. The foot button uses `menuAction`, `size="lg"`, with `<Icon name="arrow-right" size="inherit" />` after the label.
- [ ] **Step 5:** Run `pnpm typecheck && pnpm lint`. Expected: both pass.
- [ ] **Step 6:** In the browser at 1440px and 390px, on `/work`, check:
  - **Desktop:** the pill shows the bunny logo, links, and "Contact ↗".
  - **Phone:** the pill shows the logo and the ☰ button.
  - **Menu:** it opens with yellow, pink and green rows with arrows, and "Start your project →" at the foot.
  - **Current page:** "Work" is underlined in both the pill and the menu.
  - **Scrolling:** the header hides on scroll down and comes back on scroll up, with no bottom border.
- [ ] **Step 7: Commit** `feat: build the retro site header and mobile menu`

### Task 4: Retro footer

**Files:**

- Modify: `src/features/navigation/types.ts`, `src/features/navigation/definitions/footer.ts`
- Modify: `src/features/navigation/components/SiteFooter/SiteFooter.tsx`
- Modify: `src/features/navigation/components/SiteFooter/components/Top/Top.tsx`, `components/Brand/Brand.tsx`
- Delete: `src/features/navigation/components/SiteFooter/components/Bottom/` (if nothing is left in it)

**Interfaces:**

- Consumes: `Logo layout="mark"` (Task 1) and `NavList variant="onInk"` (Task 2).
- Produces: `TFooterNavigation` = `{ label: string; links: TNavigationLink[] }` and `TFooter` = `{ navigation: TFooterNavigation; copyright: string }`.

- [ ] **Step 1:** Data. Drop `tagline`, `backToTop` and `TFooterNavigation.title` from the types and from `FOOTER`. The links stay Work, Services, About and Contact. `copyright` stays `'Pixelhop'`.
- [ ] **Step 2:** `SiteFooter`: `<footer className="bg-retro-ink text-retro-on-ink …">` with vertical padding to match the canvas (`clamp(48px,6vw,80px)` top, 32px bottom, using the nearest retro spacing tokens) `> Container > SiteFooter.Top`, containing `SiteFooter.Brand` (the wordmark), then a row with `NavList label={navigation.label} variant="onInk" size="md" items={transformFooterLinks(navigation.links)}` and `<p><small>© {year} {copyright}</small></p>` styled as `type-retro-label-s`. `transformFooterLinks(links: TNavigationLink[]): INavListItem[]` maps to `{ label, href }`.
- [ ] **Step 3:** `Brand` renders the wordmark as a `<p role="img" aria-label="Pixelhop">` with an `aria-hidden` row of 8 equal grid cells, a 3px cream outline, 18px radius and 3px ink dividers between the cells (follow `TileHero`'s tiles and bunny slots for the dividers and the bunny cell). The cells: `Tile` P (`primary`), I, X, E, L (`secondary`), H (`primary`), a bunny cell (`bg-retro-ink` holding `<Logo layout="mark" variant="onInk" label="" />`), then P (`secondary`). Scale the letter size to the container (canvas: `min(100cqw / 8 * .72, 88px)` with `container-type: inline-size`). The wordmark grows to about 760px at most. `Top` is `flex flex-wrap items-end justify-between` with a gap.
- [ ] **Step 4:** Delete `Bottom` and its `SiteFooter.Bottom` assignment, plus any unused `TextLink`, `SiteLogo` and `LinkGroup` imports.
- [ ] **Step 5:** Run `pnpm typecheck && pnpm lint`. Expected: both pass.
- [ ] **Step 6:** In the browser at 1440px and 390px:
  - **Look:** an ink footer with the tiled `PIXELH🐰P` wordmark, the cream uppercase links and © 2026 Pixelhop.
  - **Wrapping:** the links wrap under the wordmark on phone.
  - **Keyboard:** tabbing shows a cream focus ring on each link.
  - **Screen reader:** the accessibility tree reads the wordmark as one image, "Pixelhop".
- [ ] **Step 7: Commit** `feat: build the retro site footer`

### Task 5: Docs and full check

**Files:**

- Modify: `docs/agents/features.md` (Layout-level features section)

- [ ] **Step 1:** Update the Layout-level features section:
  - `SiteHeader` composes `HeadRoom`, `Container` and `NavPill`.
  - `DesktopNav` fills `NavPill.Links` and `NavPill.Action`.
  - `OffcanvasMenu` sits in `NavPill.Menu` and colours its rows by index from `MENU_ROW_VARIANTS`.
  - `TNavigation` has `menuAction`.
  - `SiteFooter` composes `Top` and `Brand` (the tiled wordmark) on ink. `Bottom` is gone.
- [ ] **Step 2:** Run `pnpm typecheck && pnpm lint && pnpm build`. Expected: all pass.
- [ ] **Step 3:** Open `/`, `/work`, `/services` and `/foundations` once more at desktop and phone widths. Expected: no layout breaks, and no console errors.
- [ ] **Step 4: Commit** `docs: describe the retro header and footer`
