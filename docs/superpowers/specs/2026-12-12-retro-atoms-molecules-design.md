# Retro v2 atoms and molecules

## Intent

The retro v2 token layer is done (`2026-12-11-retro-tokens-design.md`). Rebuild the atoms and molecules on it, from the canvas `dabb42b3` boards `Retro-atoms`, `Retro-molecules` and `Retro-molecules-2`. Restyle existing components, build the missing ones, and show them all on /foundations. The result is one open PR to review.

## Goals

- Every non-form atom and molecule on the three boards exists as a component styled only with `retro-*` tokens.
- Composition over prop-heavy components. Compound parts where a component has several pieces, as ProjectCard and CaseStudy already do.
- Fluid and responsive: no fixed `w-*`/`h-*`/`max-h-*`; size with padding and fluid type.
- Each component shown on /foundations.

## Non-goals

- Form items: Input, Textarea, Label, Hint, Error message, Choice chip, Form note, Form field, Choice group, Error summary, Alert. They come later in their own piece of work. The Button busy ("Sending") state goes with them; disabled stays in this work.
- Organisms, templates and features: no restyle. They get only the edits needed to compile after API changes.
- Wiring NavPill into the site header (a feature/organism change).
- Removing v1 tokens or dropping the `retro-` prefix.

## Anti-goals

- God components: no props that switch which parts render or carry slot content (`title`, `cta`, `icon` slot props). Parts are composed as children.
- Fixed dimensions on components (see Constraints for round shapes).
- Hard-coded copy in atoms and molecules.

## Constraints

- `docs/agents/atomic-design.md` and `docs/agents/class-recipe.md` rules hold: recipe in `<Name>.variants.ts`, `variant` is colour only and names come from the fixed list, no `className` prop, native children types, no external spacing, imports from the same level or lower.
- No tests or Storybook (agreed). Checks: `pnpm typecheck`, `pnpm lint`, `pnpm test`.
- Breakpoints stay Tailwind defaults. The boards' 980px switch maps to `lg`, 640px to `sm`.
- v2 is flat: no shadows on touched components.
- Round shapes (IconButton 44 and Go 52, NumberBadge 44, sticker stamps): build from padding around the content plus `aspect-square` and `rounded-retro-round`, with a `min-w-*` floor where needed. No `size-*`/`w-*`/`h-*`.
- The site isn't live. Pages can look mixed (v2 atoms inside v1 organisms) until later work.

## Approaches

1. **Restyle in place, add only what's missing.** Picked. Each board item becomes a variant or part of an existing component, or a new component when nothing fits. Smallest diff; keeps the compound APIs already in place.
2. Rebuild from the boards with board names, delete v1, rewire every caller. Rejected: large diff and caller churn for names alone.
3. Separate PRs for atoms and molecules. Rejected: the user wants one PR.

## Decisions

### Atoms

| Board item                                                                                   | Component                      | Change                                                                                                                                                                                                                                                                                                                                                                 |
| -------------------------------------------------------------------------------------------- | ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Button: primary (yellow), outline, ink, ink on yellow, outline on ink; sizes L/M/S; disabled | `Button`                       | Restyle. Variants: `primary`, `secondary` (outline), `accentInk` (ink), `onPrimary` (ink on yellow), `secondaryOnInk` (outline on ink). Sizes `lg`/`md`/`sm` from the board (L 52, M 48, S 44 tall, converted to padding). Hover tilt from the board, focus via `focus-ring-retro` / `focus-ring-retro-on-ink`. Disabled: dashed stroke, no fill, no hover. Drop `xl`. |
| Go (52 round, arrow) and Icon button (44 round, yellow, 20px icon)                           | `IconButton` (molecule, stays) | Restyle. Add `size` `md` (44) and `lg` (Go, 52). Always `aria-label` (existing `label` prop).                                                                                                                                                                                                                                                                          |
| Nav link, menu link                                                                          | `NavLink`                      | Restyle `md` as the nav link (Label S, underline on hover, `aria-current` 3px underline). `lg` becomes the menu link.                                                                                                                                                                                                                                                  |
| Text link, hover, on ink, footer link                                                        | `TextLink`                     | Restyle; add `onInk`. Footer link is `onInk` plus a `size` for Label S.                                                                                                                                                                                                                                                                                                |
| Tag                                                                                          | `Tag`                          | Restyle to the board (13px tag type, 4/14 padding). Keep the accent variants that have tokens.                                                                                                                                                                                                                                                                         |
| Highlight                                                                                    | `Highlight`                    | Restyle: pink pill, -2deg, padding from the board.                                                                                                                                                                                                                                                                                                                     |
| Stamp, ring stamp, oval                                                                      | `Sticker`                      | Restyle; `layout` `stamp` / `ring` / `oval`. Decorative by default (`aria-hidden`), as the board says.                                                                                                                                                                                                                                                                 |
| Browser frame                                                                                | `BrowserFrame`                 | Restyle: yellow bar, three dots, frame radius, 3:2 body.                                                                                                                                                                                                                                                                                                               |
| Letter tile                                                                                  | `Tile`                         | Restyle; remove fixed `size-*`, use padding around the letter.                                                                                                                                                                                                                                                                                                         |
| Skip link                                                                                    | `SkipLink` (core)              | Stays in `core`. Move its inline classes into `SkipLink.variants.ts` (`variant` `primary`) and restyle to the board.                                                                                                                                                                                                                                                   |
| Logo (nav lockup, footer wordmark)                                                           | `Logo` / `SiteLogo`            | Restyle only. The mark itself doesn't change.                                                                                                                                                                                                                                                                                                                          |
| Placeholder, text placeholder, image placeholder                                             | `Placeholder` (new)            | Dashed 3px, names the missing thing (content as children). `layout` `block` / `text` / `image`.                                                                                                                                                                                                                                                                        |
| Browser slot                                                                                 | `BrowserSlot` (new)            | Dashed browser frame tilted 2deg, label as children.                                                                                                                                                                                                                                                                                                                   |
| Number badge                                                                                 | `NumberBadge` (new)            | 44 round, display numeral.                                                                                                                                                                                                                                                                                                                                             |
| Divider, divider on ink                                                                      | `Divider` (new)                | `<hr>`, 3px rule; `primary` and `onInk`.                                                                                                                                                                                                                                                                                                                               |
| Outline display                                                                              | `OutlineDisplay` (new)         | Two outlined echoes then the word in cream with an ink stroke. The real word in `VisuallyHidden`, the echoes `aria-hidden`. Word as children.                                                                                                                                                                                                                          |

### Molecules

| Board item                            | Component                                  | Change                                                                                                                                                                                                                                        |
| ------------------------------------- | ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nav pill                              | `NavPill` (new)                            | Compound: an outlined pill holding `SiteLogo`, `NavList`, the Contact `Button` and the menu `IconButton`, composed by the caller as children. Links and Contact hide below `lg`, menu button shows. Contact current page turns the pill pink. |
| Service tile (feature, regular, wide) | `ServiceCard`                              | Restyle existing parts. Shapes come from composition (feature adds an art part), not a shape prop, unless the builder finds that impossible.                                                                                                  |
| Project card                          | `ProjectCard`                              | Restyle existing parts; media stacks on top below `lg`.                                                                                                                                                                                       |
| Why item                              | `ReasonItem`                               | Restyle.                                                                                                                                                                                                                                      |
| Step band                             | `ProcessStep`                              | Restyle; hover nudges the name 12px right (motion-safe).                                                                                                                                                                                      |
| Quote                                 | `Testimonial`                              | Restyle: pixel quote marks on a yellow panel, Body XL quote, Small credit, oval Sticker.                                                                                                                                                      |
| Action pairs                          | `ActionGroup`                              | Restyle only. The board's "one filled, then outline or text link" rule is caller composition, documented on /foundations.                                                                                                                     |
| Service row                           | `ServiceDetail`                            | Restyle; art flips side on alternate rows (CSS on the parent list or a `layout` axis); stacks below `lg`.                                                                                                                                     |
| Case study head, detail block         | `CaseStudy` (`Title`, `Content`, `Detail`) | Restyle existing parts.                                                                                                                                                                                                                       |
| Footer nav                            | `LinkGroup`                                | Restyle on ink: Label S cream links. The copyright stays with the caller.                                                                                                                                                                     |
| Browser slot card                     | `BrowserSlotCard` (new)                    | Compound: heading, action and `BrowserSlot` as children parts.                                                                                                                                                                                |
| Next step                             | `NextStep` (new)                           | `NumberBadge`, a bold lead word and a line of text, as parts.                                                                                                                                                                                 |
| Contact line                          | `ContactLine` (new)                        | Line of text with an email `TextLink` as children.                                                                                                                                                                                            |
| Section head                          | SectionLayout parts (organism)             | Restyle the parts only, since they are the board's section head.                                                                                                                                                                              |

`Dialog`, `HeadRoom`, `TeamMember` and `TileGrid` aren't on the boards: swap their v1 token classes for the `retro-*` equivalents, no redesign.

### Callers

Renamed or removed variants and sizes (`Button` `secondary`/`onInk`/`xl`, removed shadows) break callers in `src/features`, organisms and /foundations. Update each to the nearest new option so everything compiles. No visual work beyond that.

### /foundations

Showcase every atom and molecule with the states the boards show (default, hover and focus where useful, variants, sizes). Reuse the existing showcase pattern. Existing showcases keep working.

### PR

One branch, one open PR, conventional commits split by component, no co-author lines.

## Calls made without asking (check these)

- Button variant names follow the naming rules: outline → `secondary`, ink → `accentInk` (precedent: `Card`), ink on yellow → `onPrimary`, outline on ink → `secondaryOnInk`.
- Busy ("Sending") state deferred with the forms, because the board ties it to the contact form.
- Go is an `IconButton` size, not a Button variant (user's call).
- IconButton stays a molecule (it imports `Icon`).
- Detail block is the existing `CaseStudy.Detail`, not a new molecule.
- NavPill is built but not wired into the header.
- Letter tiles combine into words on the page, so no "tile word" molecule; /foundations composes one.

## Left to the builder

- Exact values (padding, radius, rotation, type role per element) from the board markup. Read the boards with `read_file` on canvas `dabb42b3`.
- Converting board heights to padding: (height - borders - line height) / 2.
- Which icon names the menu, close and arrow use (from `ICON_NAMES`, adding an icon if one is missing).
- Order of work and commit grouping.
