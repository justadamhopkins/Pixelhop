# Atomic design

Components live in `src/components/_atoms`, `_molecules`, `_organisms`, `_templates`. Source: https://atomicdesign.bradfrost.com/chapter-2/

## Levels

- Atom: one basic element that can't be broken down further and stay useful. Button, input, label, icon, heading.
- Molecule: a few atoms working together as one unit with one job. Search field (label + input + button), card meta.
- Organism: a distinct section of the UI built from molecules, atoms or other organisms. Header, footer, product grid.
- Template: places organisms in a layout. Defines content structure, not final content.
- Page: a template with real content. Lives in `src/app`, not `src/components`. A page is route → template → page definition: the route passes a definition from `src/features/page/definitions` to the template, which renders it through `ModuleRenderer`. See [Features](features.md).

## Rules

- Components only set internal spacing (padding, gap). Never external spacing (margin, positioning, width in a layout). The parent sets layout, so each component can be composed anywhere.
- Size components with padding, so they grow with fluid type. Convert a design's height to vertical padding: (height − borders − line height) / 2 at the smallest font size. Use `min-h-*` only when padding can't do it. Never set `max-h-*` or fixed `w-*`/`h-*` on a component. A `min-w-*` floor is fine (Button has `min-w-24`).
- Every component at every level is variant based. Its styles live in a class recipe file (`<Name>.variants.ts`) with a `variant` that has a `primary` option, set in `defaultVariants`. Change appearance by adding a variant, never with `className`. See [Class recipe](class-recipe.md).
- Components never accept `className`. `TPolymorphicProps` already drops it; non-polymorphic props wrap native props in `TWithoutClassName<…>` (`@typings/utils`). Don't hand-write `className?: never`.
- Type `children` and other native props with React's prop types: `extends TWithoutClassName<ComponentPropsWithoutRef<'span'>>` (from `@typings/utils`) and spread `...rest` onto the element, or `PropsWithChildren` to require children. Never hand-write `children: ReactNode`.
- Name variant options from the fixed list in [Variant naming](#variant-naming). Never invent a name.
- Import only from the same level or lower. Atoms import no components. Exceptions: `SiteLogo` imports `Logo` (agreed 2026-11-15), and `Logo` imports `Icon` for the bunny mark (agreed 2026-12-13), and form atoms (`src/components/_atoms/form`) import `Icon` for the error and arrow icons (agreed 2026-12-14). Non-visual utilities in `src/components/utilities` (`@utilities/*`, e.g. `ListRenderer`) render no markup of their own, except `VisuallyHidden` (screen-reader-only text), so any level may import them. Molecules import atoms. Organisms import molecules, atoms or organisms. Exception: templates may import `@features/page` (`ModuleRenderer`, page types) to render page definitions (agreed 2026-11-25).
- One job per molecule. If it does two things, split it.
- Atoms and molecules take content as props, never hard-coded copy or data fetching. Organisms and templates may fetch data.
- Organisms take their section header as `children`, composed by the caller from the `SectionLayout` parts (`SectionLayout.Header`, `HeadingGroup`, `Eyebrow`, `Title`, `Intro`, plus any action as a plain child of `Header`). Sections aren't labelled with `aria-labelledby` by default; pass `aria-label` on the rare section that should be a landmark. Hero, TileHero, OutlineHero and StatusHero build their own heading; Confirmation builds its own `h2`.
- Action areas are composed with `ActionRow` (the row) and `ActionGroup` (the buttons, `layout` `row` or `stack`), so they take any children (buttons with icons, button rows, a button plus a text line with a link). Hero takes its actions in `Hero.Actions`, StatusHero in `StatusHero.Actions` inside `StatusHero.Body` and Confirmation in `Confirmation.Actions`; `CallToAction.Copy` holds the title and an `ActionGroup`. Hero, SplitSection, CallToAction, Confirmation and StatusHero are compounds, so the caller composes their parts (`Hero.Art`, `SplitSection.Copy`, `SplitSection.Art` holding `SplitSection.Stage` and `SplitSection.Sticker`, `Confirmation.Steps`, `StatusHero.Reels` and `StatusHero.Body`, which takes `title` and `lede`) as children. `Stage` (framed art field) and `Reel` (one slot reel column, used by `StatusHero.Reels`) are atoms. `ProjectList` is a compound: `ProjectList.Items` and `ProjectList.Footer` sit inside it in the order the caller chooses. `CaseStudy` is too: a non-link project write-up whose `Detail` parts go inside `CaseStudy.Body` after `CaseStudy.Content`. No ReactNode slot props for actions or footers.
- Templates show structure with placeholder content. Test them with real content extremes in stories (short and long text, empty and full lists).
- Name by what a component is, not where it's used (`Card`, not `HomepageCard`).
- Not sure which level? Pick the lower one. Promote it when it grows.

## Variant naming

`variant` sets colour only. Its option keys are camelCase and come from this list:

| Kind              | Names                                                                       | Use                                                                                                  |
| ----------------- | --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Emphasis          | `primary`, `secondary`, `tertiary`                                          | Decreasing emphasis. `primary` is the default look. `secondary` is the `bg-surface` (paper) version. |
| Background        | `on<Token>`: `onInk`, `onPrimary`                                           | The component sits on that token's background. Combine with emphasis when needed: `secondaryOnInk`.  |
| Decorative colour | `accent<Colour>`: `accentYellow`, `accentPink`, `accentGreen`, `accentBlue` | Named after the theme token (`bg-accent-pink`).                                                      |

Anything that isn't colour gets its own axis, never `variant`:

- `size`: dimensions or type scale (`sm`/`md`/`lg`, or `display`/`h2`/`h3` for headings).
- `layout`: which parts render or how they're arranged (Logo `full`/`mark`/`wordmark`).
- Booleans start with `is`/`has` (`hasShadow`).

Before adding an option, check whether an existing name fits. A new colour needs a theme token first, then an `accent<Colour>` option.
