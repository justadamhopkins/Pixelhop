# Site header and off-canvas menu

Date: 2026-11-28
Design: [Home desktop](https://claude.ai/artifact/U1aHvG5GJgDdsit8VDUwtN#artboard-Home), [Mobile menu, open](https://claude.ai/artifact/U1aHvG5GJgDdsit8VDUwtN#artboard-Menu-mobile)
Prior art: Speech Hoppy `src/features/navigation`, `src/components/_molecules/{Dialog,HeadRoom}`, `src/components/_organisms/{SiteHeader,OffcanvasMenu}`

## Intent

The site needs its header: the main desktop menu and a mobile off-canvas menu. It works like Speech Hoppy's. The header hides when you scroll down and comes back when you scroll up. On mobile the menu opens in a Base UI dialog molecule, which an off-canvas menu organism composes. Real content meets those organisms in two feature components.

## Goals

- A sticky header that hides on scroll, on every page.
- Desktop: logo, four flat links, a "Get in touch" button.
- Mobile: full logo and a menu button that opens a right-hand panel with the logo, a close button, the links and the button.
- Generic atoms, molecules and organisms with no content. Content lives in a `navigation` feature definition.

## Non-goals

- Dropdowns or mega menus. The desktop menu is flat links.
- The footer.
- A CMS. The definition is local data shaped like a future query result.

## Anti-goals

- The header hides while focus is inside it or while the menu is open.
- The menu stays open after a navigation, or after the screen widens to desktop.
- Motion ignores `prefers-reduced-motion`.
- New dependencies beyond `motion` (added 2026-11-28 for the scroll hook, as in Speech Hoppy). No `@uidotdev/usehooks`.

## Constraints

- Follow `docs/agents/atomic-design.md`, `class-recipe.md`, `features.md` and the agent memory rules: `variant` is colour only, colours live in `primary`, no `className` prop, `<Name>.variants.ts` exports `T<Name>Variants`, padding not fixed sizes, only internal spacing.
- Base UI is `@base-ui/react` 1.8.0. Check its Dialog API in `node_modules` before writing code. Read the Next.js 16 docs in `node_modules/next/dist/docs/` for `usePathname` and the layout.
- Work on `feat/site-header`, cut from `feat/features`. The feature layer only exists there.

## Approaches

The open state of the menu needs client code. `features.md` says no `'use client'` under `src/features`.

1. Client provider in the organism. `OffcanvasMenu` owns the state and the feature stays a server component. This follows the card pattern.
2. **Chosen.** A client feature component, as in Speech Hoppy. `OffcanvasMenu` in `src/features/navigation` is `'use client'` and holds the state through a `useOffcanvasMenu` hook. Adam picked this to match Speech Hoppy. The cost: it's an exception to the features rule, and the navigation data ends up in the client bundle (four links, which is fine).
3. Uncontrolled Base UI dialog, with each link wrapped in `Dialog.Close`. Rejected because the menu stays open when the screen widens to desktop.

For animation, Base UI's `data-starting-style` / `data-ending-style` with CSS transitions do the job, instead of `motion` as in Speech Hoppy. This avoids a dependency, and the attributes are already there. `HeadRoom` sets a `data-hidden` attribute from `useHideOnScroll`, which reads scroll with `motion`'s `useScroll` and `useMotionValueEvent` like Speech Hoppy (Adam, 2026-11-28), and CSS does the translate.

## Naming

- The feature components drop "Module": `SiteHeader` and `OffcanvasMenu`, not `SiteHeaderModule` / `OffcanvasMenuModule`. ModuleRenderer doesn't render them. The root layout does, so they live in `src/features/navigation/components/`, not `modules/`.
- They share names with the organisms, so the features import the organisms aliased: `import { SiteHeader as SiteHeaderOrganism } from '@organisms/SiteHeader'` (Speech Hoppy does this).
- Props: `ISiteHeader`, `IOffcanvasMenu` (feature rule: no `Props` suffix).

## Design read-out

All colours are theme tokens: Paper `surface`, Ink `ink`, yellow `primary`.

**Header.** Sticky at the top, `bg-surface`, `border-b-4 border-ink`. The content sits in `Container` and is a row with space between, vertical padding 14px, gap 16px.

- Left: `SiteLogo` `layout` `full` at every width.
- Right, gap about 12–32px: the `NavList` `md` "Main" (desktop only), the "Get in touch" `Button` (from `md` up; below that it lives only in the menu, Adam 2026-11-28), and the menu `IconButton` `secondary`, icon `menu`, 48px (below `md` only).
- The header button has a 4px shadow and 9px vertical padding. `Button` has no size with `shadow-sm` today (`md` and `lg` use `shadow-md`). Add a `sm` size: `py-2.25`, horizontal padding about `px-3.5`–`px-5`, `type-body`, `shadow-sm`.

**Menu.** Opens below `md` only.

- Backdrop: fixed, full screen, Paper at 78% (`bg-surface/78`), `backdrop-blur-[2px]`. Click to close (Base UI does this).
- Panel: fixed to the right, full height, 80% wide, `bg-surface`, `border-l-4 border-ink`, a hard shadow of -10px 0 0 Ink (add a `shadow-panel` theme token or use an arbitrary value; builder's call). It's a flex column and scrolls if it's too tall. It slides in from the right and the backdrop fades.
- Panel header: min height 80px, `border-b-4 border-ink`, padding 0 16px 0 20px, row with space between. Full `SiteLogo` and a close `IconButton` `primary`, icon `close`, label "Close menu".
- Links: `NavList` `lg` "Main". It already does capitals, 3px dividers and the trailing arrow.
- Footer: sits directly below the last nav item (Adam, 2026-11-28), padding 32px 20px 28px, a column with gap 12px. A full-width "Get in touch" `Button` `lg` (6px shadow). No email.
- A visually hidden `Dialog.Title` "Menu".
- Only the links go in the `nav`, as the molecules spec says. The design wraps the whole panel in one, and we drop that.

**Breakpoint.** `md` (768px) for the nav and the menu button (Adam, 2026-11-28: few nav items). The full logo shows at every width (Adam, 2026-11-28).

## Parts

### Molecules (new)

**`Dialog`** (`src/components/_molecules/Dialog`). A compound wrapping Base UI Dialog. Every part is `'use client'`.

- `Dialog` (Root): `open`, `onOpenChange`, children.
- `Dialog.Trigger`: `render` (ReactElement), passed to `BaseDialog.Trigger`.
- `Dialog.Popup`: Portal + Backdrop + Popup with the slot recipe below. Variants: `side` `right` (the only option for now, default) and `variant` `primary`.
- `Dialog.Title`: takes children. Can be hidden with `VisuallyHidden`.
- `Dialog.Close`: `render` (ReactElement), passed to `BaseDialog.Close`, the same as `Dialog.Trigger`. The molecule doesn't import `IconButton`, because molecules import atoms only (Adam's decision, 2026-11-28).
- `Dialog.variants.ts`: an `sva` with slots `backdrop` and `popup`. Structure (fixed, inset, z-index, flex column, overflow) goes in `base`. The 80% width and the slide transforms go under `side.right`. Colours, border and shadow go under `variant.primary`: `backdrop` gets `bg-surface/78 backdrop-blur-[2px]`, and `popup` gets `bg-surface border-l-4 border-ink` plus the panel shadow. Transitions use `data-[starting-style]` / `data-[ending-style]` and `motion-reduce:transition-none`.

**`HeadRoom`** (`src/components/_molecules/HeadRoom`). `'use client'`. Renders `<header>`, sticky top, z-index above content and below the dialog.

- `useHideOnScroll(ref, threshold = 8)` in `hooks/`. A passive `scroll` listener, throttled with `requestAnimationFrame`. It hides after a downward scroll of more than `threshold` and shows after an upward one. The header stays shown while `scrollY` is under the header's height, while `:focus-visible` is inside it, or while `[data-popup-open]` is inside it (Base UI sets this on the trigger).
- `onFocus` shows it.
- Sets `data-hidden`. The recipe translates `-100%` when hidden, with a `transition-transform` that `motion-reduce` turns off.
- `variant` `primary`: `bg-surface border-b-4 border-ink`.

### Organisms (new)

**`SiteHeader`** (`src/components/_organisms/SiteHeader`). _Removed 2026-11-28: the feature composes `HeadRoom` and `Container` directly._ `HeadRoom` > `Container` > a row with space between (`py` 14px, `gap-4`). Children are composed by the caller. `variant` `primary` maps to `HeadRoom`'s variant with a module-level map.

**`OffcanvasMenu`** (`src/components/_organisms/OffcanvasMenu`). _Removed 2026-11-28 (Adam): the feature composes `Dialog` directly, with the panel header, nav and footer as plain markup._ Original design: Built on `Dialog`:

- Root: `open` and `onOpenChange`, passed to `Dialog`.
- `.Trigger`: `render`.
- `.Panel`: `title` (hidden `Dialog.Title`), children, rendered in `Dialog.Popup`.
- `.Header`: `closeLabel`, children (the logo). On the right it renders `<Dialog.Close render={<IconButton icon="close" variant="primary" label={closeLabel} />} />`. The organism may import the molecule `IconButton`.
- `.Nav`: children (a `NavList`).
- `.Footer`: children.

### Atoms (changed)

- `Button`: add `size` `sm` (above).
- Existing parts used as they are: `SiteLogo`, `NavLink`, `TextLink`, `Container`, `Icon` (`menu`, `close` and `arrow-right` already exist), `IconButton`, `NavList`, `VisuallyHidden`.

### Features (new): `src/features/navigation/`

- `types.ts`: `TNavigationLink = { label: string; href: string }`, `TNavigation = { links: TNavigationLink[]; action: TNavigationLink }`.
- `definitions/main.ts`: `MAIN_NAVIGATION`. Links: Work `/work`, Services `/services`, About `/about`. No Contact link: the "Get in touch" action already goes to `/contact` (Adam, 2026-11-28). Action: "Get in touch" → `/contact` (my call: the design points the header button at `#enquiry` and the menu button at `/contact`. `/contact` works on every page and matches the hero and contact definitions).
- `components/SiteHeader/SiteHeader.tsx`: server component. Renders `SiteHeaderOrganism`, then `SiteLogo` (label "Pixelhop home", `layout` `full`), the desktop `NavList` `md` in `hidden md:block`, the `Button` `sm` `as={Link}`, and `<OffcanvasMenu navigation={navigation} />`. It turns `links` into `NavList` items in a `transformLinks(links, pathname?)` function. It's a server component and doesn't know the path, so it doesn't set `isCurrent` (see "Left to the builder").
- `components/OffcanvasMenu/OffcanvasMenu.tsx`: `'use client'`. Uses `useOffcanvasMenu()`. Renders `OffcanvasMenuOrganism` with the trigger (`IconButton` `secondary` `menu`, label "Open menu", in `md:hidden`) and the panel (header with the full `SiteLogo`, `NavList` `lg`, footer with `Button` `lg`). Sets `isCurrent` from `usePathname()`.
- `components/OffcanvasMenu/hooks/useOffcanvasMenu`: `useState(false)`. Closes when `usePathname()` changes. Links don't close it themselves: tapping the current page's link leaves it open (Adam's decision, 2026-11-28). Closes when `matchMedia('(min-width: 64rem)')` matches. Returns `{ open, setOpen }`.
- `src/app/layout.tsx`: renders `<SiteHeader navigation={MAIN_NAVIGATION} />` after `SkipLink`, before `PageWrapper` (or inside it, before `main`, if `PageWrapper`'s layout needs that).
- `docs/agents/features.md`: add a section on layout-level features in `<domain>/components/`, and the one allowed `'use client'` exception (`navigation/components/OffcanvasMenu`, for menu state) with the reason.

### Stories

Storybook stories for `Dialog`, `HeadRoom` (in a tall scroll area), `SiteHeader` and `OffcanvasMenu` (open by default), with short and long content. No test files for components (memory rule).

## Left to the builder

- The exact horizontal padding on the header `Button` `sm`, and the gap between the header's right-hand items.
- Whether the -10px panel shadow becomes a theme token.
- z-index values (header below dialog).
- Current-page state in the desktop `NavList`. Either leave it off, or wrap only the `NavList` in a small client component that reads `usePathname()`. That would be a second client exception, so ask before doing it.
- Transition timing. Speech Hoppy uses 0.25s for the header and 0.28s ease-out for the panel.

## Done when

`pnpm typecheck`, `pnpm lint`, `pnpm test` and `pnpm build` pass. In the browser at desktop and phone width:

- The header hides on scroll down and shows on scroll up.
- It stays shown while it has focus or the menu is open.
- The menu opens, traps focus, and closes on Escape, the backdrop, the close button, following a link to another page, and resizing to desktop.
- Reduced motion turns off the slides.
