# Atomic design

Components live in `src/components/_atoms`, `_molecules`, `_organisms`, `_templates`. Source: https://atomicdesign.bradfrost.com/chapter-2/

## Levels

- Atom: one basic element that can't be broken down further and stay useful. Button, input, label, icon, heading.
- Molecule: a few atoms working together as one unit with one job. Search field (label + input + button), card meta.
- Organism: a distinct section of the UI built from molecules, atoms or other organisms. Header, footer, product grid.
- Template: places organisms in a layout. Defines content structure, not final content.
- Page: a template with real content. Lives in `src/app`, not `src/components`.

## Rules

- Components only set internal spacing (padding, gap). Never external spacing (margin, positioning, width in a layout). The parent sets layout, so each component can be composed anywhere.
- Every component at every level is variant based. Its styles live in a class recipe file (`<Name>.variants.ts`) with a `variant` that has a `primary` option, set in `defaultVariants`. Change appearance by adding a variant, never with `className`. See [Class recipe](class-recipe.md).
- Components never accept `className`. `TPolymorphicProps` already drops it; non-polymorphic props wrap native props in `TWithoutClassName<…>` (`@typings/utils`). Don't hand-write `className?: never`.
- Type `children` and other native props with React's prop types: `extends TWithoutClassName<ComponentPropsWithoutRef<'span'>>` (from `@typings/utils`) and spread `...rest` onto the element, or `PropsWithChildren` to require children. Never hand-write `children: ReactNode`.
- Import only from the same level or lower. Atoms import no components. Molecules import atoms. Organisms import molecules, atoms or organisms.
- One job per molecule. If it does two things, split it.
- Atoms and molecules take content as props, never hard-coded copy or data fetching. Organisms and templates may fetch data.
- Templates show structure with placeholder content. Test them with real content extremes in stories (short and long text, empty and full lists).
- Name by what a component is, not where it's used (`Card`, not `HomepageCard`).
- Not sure which level? Pick the lower one. Promote it when it grows.
