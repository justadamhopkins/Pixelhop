# Atoms

Date: 2026-11-11

## Goal

Build the atom layer of the design system from the "Pixelhop neo brutalism ideas" canvas (https://claude.ai/artifact/U1aHvG5GJgDdsit8VDUwtN).

Source precedence: Components board, then page boards, then the idea board (v1, old exploration). The Logo HOP options board is unresolved and not a source.

## Out of scope

- Form atoms (label, input, textarea, error message, choice chip).
- Molecules: icon button, arrow tile, icon tile, number badge.
- Organisms: header, footer, mobile menu, cards.
- Image, avatar and team photo placeholders.

## Rules

From [Atomic design](../../agents/atomic-design.md), [Coding standards](../../agents/coding-standards.md) and [Class recipe](../../agents/class-recipe.md):

- Each atom lives in `src/components/_atoms/<Name>/`:
  - `<Name>.tsx`
  - `<Name>.variants.ts`
  - `<Name>.stories.tsx`
  - `index.ts`, exporting the component and its props type.
- Import with `@atoms/<Name>`.
- Atoms import no components.
- Every recipe has a `variant` with a `primary` option, set in `defaultVariants`.
- Change appearance with variants, never `className`.
- Atoms set internal spacing only. No margin, positioning or layout width.
- Copy comes in through props or `children`. Nothing hard-coded.
- Name by what it is, not where it's used.
- Booleans use an `is` or `has` prefix.
- Stories titled `Atoms/<Name>`.

Hover, press and focus use the existing tokens:

- shadows `shadow-xs` to `shadow-lg`
- `--default-transition-duration: 120ms`
- the `:focus-visible` outline in `base.css`

## Atoms

Build in this order.

| #   | Atom           | Default element | Polymorphic | Variants / states                                                                                                                    |
| --- | -------------- | --------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | `Icon`         | `svg`           | no          | `name` · `size` · colour from `currentColor`                                                                                         |
| 2   | `Tile`         | `span`          | no          | `variant`: primary (yellow), paper · `size`: 44, 56, 64 · `hasShadow` (4px) · `children`                                             |
| 3   | `Button`       | `button`        | yes         | `variant`: primary (yellow), secondary (paper), on-ink (yellow shadow) · `size`: 56, 48 · hover, press, focus, disabled · `children` |
| 4   | `TextLink`     | `a`             | yes         | primary: 3px underline, 6px offset, hover yellow background · `children`                                                             |
| 5   | `NavLink`      | `a`             | yes         | `variant`: primary (header), large (stacked caps menu, bottom rule) · hover yellow · current                                         |
| 6   | `Eyebrow`      | `span`          | yes         | `variant`: primary (ink square), on-ink (yellow square and text) · `children`                                                        |
| 7   | `Heading`      | `h2`            | yes         | `variant`: primary (h2 role), display, h3 · `as` sets the level separately from the look                                             |
| 8   | `Highlight`    | `mark`          | no          | `variant`: primary (yellow), paper, on-ink (yellow, ink text) · `box-decoration-break: clone`                                        |
| 9   | `Tag`          | `span`          | yes         | `variant`: primary (border only), green, blue, pink · padding 5px 10px                                                               |
| 10  | `Sticker`      | `span`          | no          | `variant`: primary (yellow), pink, paper · `tilt`: left, right · `case`: upper, sentence                                             |
| 11  | `Logo`         | `svg` + text    | no          | `variant`: primary (lockup), mark, wordmark · `tone`: primary, reversed                                                              |
| 12  | `BrowserFrame` | `div`           | no          | primary: 3 dots bar + `children` slot for the screenshot                                                                             |

### Polymorphic atoms

Typed with `TPolymorphicProps` from `src/types/polymorphic.ts`. `as` swaps the element; the recipe classes stay the same.

| Atom       | Likely `as` overrides | Why                                                               |
| ---------- | --------------------- | ----------------------------------------------------------------- |
| `Button`   | `a`, next/link `Link` | Most buttons on the boards are links ("Start your project", CTAs) |
| `TextLink` | next/link `Link`      | Internal routes need client navigation                            |
| `NavLink`  | next/link `Link`      | Header and menu links are internal routes                         |
| `Eyebrow`  | `h2`, `p`             | Work and Services boards use the eyebrow as the section's `h2`    |
| `Heading`  | `h1` to `h6`          | Level follows the page outline, look follows the variant          |
| `Tag`      | `li`                  | Groups of tags are lists                                          |

Not polymorphic, with no override seen on the boards: `Icon`, `Tile`, `Highlight`, `Sticker`, `Logo`, `BrowserFrame`. Promote one if a need shows up.

### Icon

- `name` maps to one source per icon:

  | Name                  | Source                                            |
  | --------------------- | ------------------------------------------------- |
  | `arrow-right`         | react-icons `LuArrowRight`                        |
  | `arrow-up-right`      | react-icons `LuArrowUpRight`                      |
  | `menu`                | react-icons `LuMenu`                              |
  | `close`               | react-icons `LuX`                                 |
  | `ai-native`           | system SVG, 7x7 pixel grid                        |
  | `fast-turnaround`     | system SVG, 7x7 pixel grid                        |
  | `direct-to-team`      | system SVG, 7x7 pixel grid                        |
  | `attention-to-detail` | system SVG, 7x7 pixel grid                        |
  | `quote`               | system SVG, 8x6 pixel grid                        |
  | `process-arrow`       | system SVG, points down below the `md` breakpoint |

- react-icons is used unless the design system already defines the icon.
- Line icons render at a 3px stroke with square caps, to match the boards. If react-icons cannot take a stroke width override, the implementation plan raises it before going further.
- Pixel icons use `shape-rendering="crispEdges"`. Paths are copied from the Components and Home boards.
- No `label` prop: `aria-hidden="true"`. With `label`: `role="img"` and `aria-label`.

### Button

- Renders `button` by default, with `type="button"`. Pass `as` for a link.
- Trailing icons go in through `children`. The caller passes `<Icon />`.
- Hover: moves 3px, shadow drops to 3px. Press: moves 6px, shadow drops to 0. 120ms.
- Disabled: dashed border, no shadow, `not-allowed` cursor.

### TextLink

- Trailing icons go in through `children`.
- Hover: yellow background, ink text.

### NavLink

- `isCurrent` sets `aria-current="page"` and the yellow background with ink border.
- Primary: 44px minimum height, transparent 3px border at rest.

### Logo

- Brand mark SVG from the Brand board.
- Reversed: the mark's shadow turns Paper, for Ink grounds.
- Same `label` rule as `Icon`: no `label` means `aria-hidden="true"` (e.g. inside a link that has its own `aria-label`).

## Square bullet utility

- No component; the CSS rule of least power applies.
- Add `@utility list-square` to `src/styles/type.css`.
- It gives each `li` a 10px ink square marker, the way the Services board does.

## Testing

- One small Vitest test where there is logic:
  - `Icon`: name lookup, and aria handling with and without `label`.
  - `Button`: renders `button` with `type="button"` by default, and the `as` element when given.
  - `Heading`: renders the `as` level with the variant's look.
  - `NavLink`: `aria-current` when `isCurrent`.
  - `Logo`: each variant renders.
- Visual-only atoms get stories only.
- Before finishing: `pnpm typecheck`, `pnpm lint`, `pnpm test`.
