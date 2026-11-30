# Services page: atomic layer

Date: 2026-11-30
Design: [Services desktop](https://claude.ai/artifact/U1aHvG5GJgDdsit8VDUwtN#artboard-Services), [Services mobile](https://claude.ai/artifact/U1aHvG5GJgDdsit8VDUwtN#artboard-Services-mobile)

## Goal

Plan and build the atoms, molecules and organisms the `/services` page needs, so a later round can add the modules, page definition and route. The Work page is at MVP, and Services is the next page.

## Out of scope

- Feature modules, the page definition, the template and `src/app/services/page.tsx`.
- Module fixes for this page, which are noted here only for the next round:
  - `TextHeroModule` hardcodes `accentPink`. Services needs `accentBlue`.
  - `HowWeWorkModule` hardcodes the yellow sticker, uses the default section colour and makes the last step yellow. Services needs a `secondary` sticker, `accentBlue` and an ink last step.
- The current nav link colour per page (design: pink on Work, blue on Services; code: always yellow). This is a separate change.
- More content in the service card's right-hand panel (lists, price, link). It stays one line for now (Adam, 2026-11-30).

## The page, top to bottom

| #   | Section                                                                 | Built with                                                                                                    |
| --- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 1   | Text hero, blue: "Our **craft**" + intro                                | Existing `TextHero` + `Highlight` (`block`, `secondary`)                                                      |
| 2   | "Our services", paper: 4 full-width split cards                         | `ServiceGrid` with **new** `stack` layout + **new** `ServiceDetail`                                           |
| 3   | "How we work", blue: eyebrow, title, cream sticker, 4 steps with arrows | Existing `ProcessStepList` + `Sticker` `secondary`; **extended** `ProcessStep` / `Card` for the ink last step |
| 4   | CTA, ink: "Got a project? Let's talk." + button                         | Existing `CallToAction`                                                                                       |

## Summary of changes

| Component         | Level    | Status | Change                                                            |
| ----------------- | -------- | ------ | ----------------------------------------------------------------- |
| `TextHero`        | Organism | Reuse  | None                                                              |
| `Highlight`       | Atom     | Reuse  | None                                                              |
| `SectionLayout`   | Organism | Reuse  | None (`accentBlue` exists)                                        |
| `Sticker`         | Atom     | Reuse  | None (`secondary` exists)                                         |
| `ProcessStepList` | Organism | Reuse  | None (accepts any `ProcessStep` variant per item)                 |
| `CallToAction`    | Organism | Reuse  | None                                                              |
| `Card`            | Atom     | Extend | New `variant` option `accentInk`                                  |
| `ProcessStep`     | Molecule | Extend | New `variant` option `accentInk`                                  |
| `ServiceGrid`     | Organism | Extend | New `layout` axis `grid` / `stack`, new `ServiceGrid.variants.ts` |
| `ServiceDetail`   | Molecule | New    | Two-panel, non-link service card                                  |

## Approaches

### Service rows

- **Chosen: a new `ServiceDetail` molecule.** It follows `CaseStudy`: a full-bleed `lg` card that isn't a link, with two panels that wrap.
- Rejected: a `split` layout on `ServiceCard`. `ServiceCard` is an interactive link teaser with number, tag and CTA parts. One card would do two jobs. This is the same call made for `CaseStudy` vs `ProjectCard`.
- Rejected: a new list organism. `ServiceGrid` already renders `ul > li` with shadow room. A `stack` layout covers the single column.

### Ink last step

- **Chosen: an `accentInk` option on `Card` and `ProcessStep`.** The variant naming list has no ink fill. `ink` is a theme token, and the decorative pattern is `accent<Token>`. (My call; the alternative names were `onInk`, which means "sits on ink", and `tertiary`, which is about emphasis, not colour.)

## Extend: `Card` (atom)

`src/components/_atoms/Card/Card.variants.ts`, add to `variant`:

```ts
accentInk: 'border-ink bg-ink text-surface shadow-ink',
```

`text-surface` is set so text inside inherits a readable colour. Check focus colour on ink if anything focusable ever sits inside (none does today).

## Extend: `ProcessStep` (molecule)

`ProcessStep.variants.ts`, add `accentInk`:

```ts
accentInk: { text: 'text-surface', detail: 'border-surface text-surface' },
```

`ProcessStep.tsx`:

- `tileVariantMap` gains `accentInk: 'primary'` (yellow tile, ink number, as in the design).
- Add a `headingVariantMap` (module-level, `as const satisfies Record<…>`): `primary → 'primary'`, `accentYellow → 'primary'`, `accentInk → 'onInk'`. Pass it to `Heading`.
- `Card` already receives `variant`, so it picks up `accentInk`.

## Extend: `ServiceGrid` (organism)

New `ServiceGrid.variants.ts` (layout slots, no `variant` axis; colour comes from `SectionLayout`, like `ProcessStepList`):

| `layout`         | `list` classes                                                               |
| ---------------- | ---------------------------------------------------------------------------- |
| `grid` (default) | `grid grid-cols-1 gap-space-m pr-1.5 pb-1.5 sm:grid-cols-2` (today's)        |
| `stack`          | `grid grid-cols-1 gap-space-m pr-2.5 pb-2.5` (room for the 10px `lg` shadow) |

- `IServiceGridProps` gains the `layout` prop via `TServiceGridVariants`.
- Design gap between rows is 32px. Use the closest `gap-space-*` token.
- The home page keeps `grid` by default, so `ServicesModule` doesn't change.

## New molecule: `ServiceDetail`

`src/components/_molecules/ServiceDetail/` with `ServiceDetail.tsx`, `ServiceDetail.variants.ts`, `index.ts`. Not a compound: it has two fixed slots, so props are enough.

| Prop       | Details                                                                                                                                     |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`    | `string`. Rendered with `Heading as="h3" size="h3"`.                                                                                        |
| `children` | The one-line description, from native props. Rendered in a `p` with `type-body-lg`.                                                         |
| `variant`  | `primary` only for now (paper card, ink text). Default `primary`.                                                                           |
| native     | `TWithoutClassName<Omit<ComponentPropsWithoutRef<'article'>, 'title'>>`, spread onto the root (`id` for `#design`-style anchors, `aria-*`). |

- Root: `Card as="article" size="lg" isFullBleed`, not interactive (no hover lift). Inside, a `flex flex-wrap` row.
- Panels: title panel `grow-10 basis-85` (≈340px), body panel `grow-16 basis-105` (≈420px), a 1 : 1.6 split. Both `min-w-0`, padding `p-space-m md:p-space-l` (design: clamp 24–40px).
- Divider: the body panel draws a 3px ink line on its left and top with `shadow-[-3px_0_0_var(--color-ink),0_-3px_0_var(--color-ink)]`, the same trick as `CaseStudy`. The card border hides whichever edge isn't between the panels, so it reads vertical side by side and horizontal when wrapped. A border can't do this: the panels wrap on the card's width, not a breakpoint, and a border on the outer edge would double the card border to 6px. Add a one-line comment above the class in the recipe saying so (Adam, 2026-11-30).
- Recipe: `sva` with slots `root`, `title`, `body`, `text`. Colour classes (`text-ink`, divider shadow) live in `variant.primary`.

## Left to the builder

- Exact `gap-space-*` / `basis-*` values closest to the design numbers.
- Storybook stories for `ServiceDetail` (short and long title, long text), `ServiceGrid` `stack`, and `ProcessStep` `accentInk`.
- A `/foundations` showcase entry if that page lists the other molecules.
- Checks: `pnpm typecheck`, `pnpm lint`, browser check. No test files in this repo.
