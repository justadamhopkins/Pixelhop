# Organisms (home page)

Date: 2026-11-16

## Goal

Build the organism layer for the Home board of the "Pixelhop neo brutalism ideas" canvas (https://claude.ai/artifact/U1aHvG5GJgDdsit8VDUwtN), plus the atom and molecules the organisms need.

Organisms are a generic layer that any page can reuse. They hold no copy, data or business logic. A later feature layer passes in the real content and composes the Home page.

Source precedence as in earlier rounds: Components board, then page boards, then the idea board.

## Out of scope

- Header, mobile menu and footer.
- The feature layer and the Home page itself (`src/app/page.tsx`).
- Other pages' sections.
- Renaming the `Testimonial` molecule to `Quote`. Raised and left open.

## Rules

From [Atomic design](../../agents/atomic-design.md), [Coding standards](../../agents/coding-standards.md) and [Class recipe](../../agents/class-recipe.md):

- Each component lives in `src/components/_<level>/<Name>/` with `<Name>.tsx`, `<Name>.variants.ts` (exporting `T<Name>Variants`) and `index.ts`. Import with `@atoms/*`, `@molecules/*`, `@organisms/*`.
- Every recipe has a `variant` with `primary` in `defaultVariants`. Option names come from the variant naming table.
- No `className` prop. Native props through `TWithoutClassName<…>` or `TPolymorphicProps`.
- Internal spacing only. No margin or layout width, except `Container`, whose job is the page's max width and gutter.
- Favour composition over props. Headers, actions and items come in as slots (`ReactNode`) or arrays. No god components.
- Lists: the organism renders `ul`/`ol` > `li` and puts the molecule inside. The `li` draws dividers and arrows. Map with `@utilities/ListRenderer`.
- Prop-based molecules (ReasonItem, ProcessStep) are passed as arrays of their props. Compound molecules (ServiceCard, ProjectCard) are passed as `items` plus a `render` function, the same API as `ListRenderer`.
- Names say what a component is, not where it's used. Content-named sections (`ServicesSection`) belong to the feature layer.

## New atom

| Atom        | Details                                                                                                                                                                                                                  |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Container` | Polymorphic, default `div`. Base `mx-auto w-full px-space-s-xl`. `width`: `content` (default, `max-w-content`, 1320px as on the boards), `site` (`max-w-site`). `variant`: `primary` only (no colour), to meet the rule. |

## New molecules

| Molecule        | Built from             | Details                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| --------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SectionLayout` | `section`, Container   | Shared shell for every module. Slots: `header` (usually HeadingGroup), `action` (right of the header, wraps below on mobile), `children`. `variant`: section background (see [Section colours](#section-colours)). `spacing`: `md` (default, `py-space-2xl-3xl`), `sm`, `none`. `flush`: `top` removes top padding. `layout`: `stacked` (default, header above children), `split` (header left, children right). 3px Ink bottom border. Native `section` props (`id`, `aria-labelledby`). |
| `ActionRow`     | none (slots)           | `children` (text) on the left, `actions` slot on the right, bottom-aligned, wraps on mobile with actions full width. Used by the Hero intro row and the Contact CTA.                                                                                                                                                                                                                                                                                                                      |
| `TileGrid`      | next/link `Link`, text | `items: { number, title, href, variant }[]`, rendered as `ul` > `li` > link with the number and an uppercase title. 4 columns, 2 on mobile. Ink shows through a 3px gap, with a 3px Ink border and an 8px shadow. Hover moves a tile up 2px. Tile `variant`: `primary` (yellow), `accentBlue`, `accentPink`, `secondary` (paper).                                                                                                                                                         |

### Section colours

`SectionLayout`'s `variant` names the background its children sit on, so it matches the `onInk` options children already use:

| Option       | Background       | Home section                |
| ------------ | ---------------- | --------------------------- |
| `primary`    | `bg-surface`     | Hero, Services, How we work |
| `onPrimary`  | `bg-primary`     | Why Pixelhop                |
| `accentBlue` | `bg-accent-blue` | Featured work               |
| `accentPink` | `bg-accent-pink` | Testimonials                |
| `onInk`      | `bg-ink`         | Contact CTA                 |

## Organisms

| Organism          | Built from                                                         | Props                                                                                                                                                    | Home section     |
| ----------------- | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `Hero`            | SectionLayout, Sticker, Heading (h1, display), ActionRow, TileGrid | `label` (Sticker text), `title` (ReactNode, so the page can add Highlight), `intro`, `actions` slot, `tiles` (TileGrid items)                            | Hero             |
| `ReasonList`      | SectionLayout (`split`), ReasonItem, ListRenderer                  | `header` slot, `variant`, `items` (ReasonItem props). `ol` with 3px Ink dividers between items                                                           | 01 Why Pixelhop  |
| `ServiceGrid`     | SectionLayout, ListRenderer                                        | `header`, `action` slots, `items` + `render` (ServiceCard). `ul` grid, 4 columns on desktop                                                              | 02 Services      |
| `ProjectList`     | SectionLayout, ListRenderer                                        | `header` slot, `variant`, `items` + `render` (ProjectCard), `footer` slot (See all link)                                                                 | 03 Featured work |
| `ProcessStepList` | SectionLayout, ProcessStep, Icon (`process-arrow`), ListRenderer   | `header`, `action` slots, `items` (ProcessStep props). `ol` with an arrow between items, horizontal on desktop (scrolls when narrow), vertical on mobile | 04 How we work   |
| `QuoteBlock`      | SectionLayout                                                      | `header` slot, `variant`, `children` (a Testimonial). Caps the quote width as on the board (1000px)                                                      | 05 Testimonials  |
| `CallToAction`    | SectionLayout (`onInk`), ActionRow                                 | `header` slot (HeadingGroup onInk with Highlight), `actions` slot, `children` (the email line)                                                           | 06 Contact       |

`header` slots take the existing `HeadingGroup`. `action` slots take `TextLink` (Services) or `Sticker` (How we work). The `CardGrid`, `DividedList` and `StepList` layouts are folded into `ServiceGrid`, `ReasonList` and `ProcessStepList`. Promote one when a second organism needs it.

## How the feature layer builds Home

| Section       | Composition                                                                                        |
| ------------- | -------------------------------------------------------------------------------------------------- |
| Hero          | `Hero` with Sticker label, title with Highlight, intro, 2 Buttons, 4 service tiles                 |
| Why Pixelhop  | `ReasonList variant="onPrimary" header={HeadingGroup}` with 4 reasons                              |
| Services      | `ServiceGrid header={HeadingGroup} action={TextLink}` rendering 4 ServiceCards                     |
| Featured work | `ProjectList variant="accentBlue" header={HeadingGroup} footer={TextLink}` rendering 1 ProjectCard |
| How we work   | `ProcessStepList header={HeadingGroup} action={Sticker}` with 4 steps                              |
| Testimonials  | `QuoteBlock variant="accentPink" header={HeadingGroup}` with 1 Testimonial                         |
| Contact CTA   | `CallToAction header={HeadingGroup}` with a Button and the "Prefer email?" line                    |

## Verification

Same as earlier rounds:

- No tests or stories.
- `src/app/foundations/page.tsx` gets a section per new atom, molecule and organism, after the existing ones, showing every variant and layout with placeholder content. Compound molecules render from a client wrapper, as `ProjectCardShowcase.tsx` does.
- Before finishing: `pnpm typecheck`, `pnpm lint`, `pnpm test`, and a visual check of `/foundations` on the dev server against the Home board at 1440px and 390px.

## Left to the builder

- Exact padding and gaps, taken from the boards and converted to padding per the sizing rule.
- `SectionLayout` `sm` spacing value.
- `TileGrid` tile padding in place of the board's `min-height`.
- Whether `ProcessStepList` scrolls or wraps at tablet widths, checked against the board's 960px strip.
