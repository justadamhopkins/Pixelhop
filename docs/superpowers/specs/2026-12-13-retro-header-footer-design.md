# Retro site header, menu and footer

Date: 2026-12-13. Size: small change (short design).

## Intent

Move the whole site onto the retro header, mobile menu and footer from the design canvas (Organisms 5, Site pages). The organism layer is done; the layout chrome is the last piece still on the old look. The bunny-teal mark becomes the main Pixelhop logo everywhere.

## Goals

- `SiteHeader` composes the `NavPill` molecule: bunny logo, links, "Contact ↗" button, menu button below `lg`.
- `OffcanvasMenu` shows coloured link rows (yellow, pink, green) with arrows and "Start your project" at the foot.
- `SiteFooter` sits on ink: a tiled `PIXELH🐰P` wordmark, one row of links and the copyright.
- `Logo` atom draws the bunny-teal mark in place of the square stair mark.

## Non-goals

- No new organisms (agreed 2026-11-28 / 2026-11-29: no site header or footer organism).
- No email or socials in the footer or menu (the canvas `mn-mail` line is dropped).
- No page content changes.

## Approaches

1. **Restyle the existing features in place (picked).** Keeps the agreed layout-feature pattern; every page updates through `layout.tsx`.
2. New header and footer organisms. Rejected: reverses the agreed "no organism" decisions.
3. Parallel new navigation feature, then switch. Rejected: everything moves at once, so it only leaves two copies to keep in step.

## Design

### Data (`navigation/types.ts`, `definitions/`)

- `TNavigation` gains `menuAction: TNavigationLink`. `action` becomes `{ label: 'Contact', href: '/contact' }`; `menuAction` is `{ label: 'Start your project', href: '/contact' }`. _(My call: the canvas uses different labels in the pill and the menu.)_
- `TFooter` becomes `{ navigation: { label, links }, copyright }`. `tagline`, `navigation.title` and `backToTop` go.

### Atoms and molecules

- `Logo`: mark SVG redrawn from `bunny-teal.inline.svg` (circle face + pixel path). Slots become `face` and `pixel`; `shadow` goes. `primary` and `onInk` both: face `fill-retro-accent-green stroke-retro-ink`, pixels `fill-retro-ink`; they differ only in wordmark colour. Every `Logo` use (SiteLogo, TileHero, foundations) picks it up.
- `NavListItem`: add colour options `accentYellow`, `accentPink`, `accentGreen` (row background). `INavListItem` gains optional `variant`. _(My call.)_
- `NavLink`: add `onInk` (`text-retro-on-ink`, on-ink focus ring) for the footer links. `NavListItem`/`NavList` pass it through.
- `HeadRoom`: drop `border-b-retro` from `primary`; the pill carries the border now. Keeps sticky hide-on-scroll and surface background. _(My call.)_

### Features

- `SiteHeader`: `HeadRoom > Container > NavPill` with `NavPill.Logo` (`SiteLogo`), `NavPill.Links` + `NavPill.Action` (from `DesktopNav`), `NavPill.Menu` (`OffcanvasMenu` trigger). Action is `Button size="sm"` with `arrow-up-right`.
- `OffcanvasMenu`: keeps `Drawer`. A module-level `as const` list of row colours (`accentYellow`, `accentPink`, `accentGreen`) is applied by index in a `transformMenuLinks` function, cycling if there are more links. Foot button is `menuAction`, `size="lg"`, `arrow-right`.
- `SiteFooter`: ink background. `Top` holds the wordmark (in `Brand`) and the footer `NavList` (`variant="onInk"`, uppercase labels) with the copyright line. The wordmark is 8 `Tile`s (`P`,`H` primary, the rest secondary) with a `Logo layout="mark"` tile on ink in place of the second O, `role="img" aria-label="Pixelhop"`, tiles `aria-hidden`. `Bottom` goes if nothing is left in it.

### Docs

- Update `docs/agents/features.md` (footer parts, menu colours, header composing `NavPill`).

## Left to the builder

- Exact spacing and type tokens, matched to the canvas.
- Whether the wordmark's tile row is shared with `TileHero` or composed in `Brand` (compose in `Brand` unless the duplication is real).

## Done when

`pnpm typecheck`, `pnpm lint` and `pnpm build` pass. In the browser, the header, menu and footer match the canvas at desktop and phone widths, with `aria-current` on the active link and focus rings visible on the cream surface and on ink.
