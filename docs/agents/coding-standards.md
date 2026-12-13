# Coding standards

## React

- Each component lives in its own named folder, e.g. `Button/`.
- The folder's entry point is `index.ts`.
- Export the component and its props type from `index.ts`, e.g. `export { Button, type IButtonProps } from './Button';`.
- Prefer composition over inheritance.
- Keep components focused: use props for data and composition for structure.
- Avoid prop drilling: use context or composition instead of passing props through deeply nested components.
- Favour composition for layouts: it keeps them reusable and flexible.
- Keep components reusable: modular and decoupled.
- Use a single component with props by default. Use the compound pattern (e.g. `Tabs`, `Tabs.List`, `Tabs.Panel`) when several parts share state and consumers need to control their order or layout.
- A single value (a number, a letter, a label) is a named prop typed `string`, not `children`: `<NumberBadge number="1" />`, `<Tile letter="O" />`, `<Sticker label="…" />`. Keep `children` for content that may hold markup (headings, body text, buttons). Don't make a compound part that only wraps one value or one atom (e.g. `NextStep.Number` around `NumberBadge`); make it a prop.
- Compound components:
  - Each part lives in its own folder under `components/` inside the root component's folder, e.g. `ProjectCard/components/Media/Media.tsx` with its own `index.ts`.
  - Parts attach to the root by assignment: `ProjectCard.Media = Media;`. Don't use `Object.assign`.
  - Add a shared context (built with `@utilities/createContext`) only when parts share state. Put the shared context in `<Name>Provider.tsx` (`'use client'`) next to the root. The root file stays a server component so server code can use its dot parts and pass `as={Link}`.
  - A layout compound with nothing shared (e.g. `SectionLayout`) is plain server parts attached by assignment: no context, no `'use client'`.
- No ReactNode slot props for actions or footers (`actions`, `footer`). Compose them as children: `ActionRow` around the content and an `ActionGroup`; Hero and CallToAction take their actions as `children`; `ProjectList.Footer` goes inside `ProjectList`.
- Be explicit with props: destructure and pass props by name instead of spreading `{...rest}`. Spread only when more than 7 props would otherwise be passed.

## Constants

- Constant objects use SCREAMING_SNAKE_CASE for the name and the keys, e.g. `MODULE_TYPE = { HERO: 'HERO' }`, `STICKER_LAYOUTS = { OVAL: Oval }`.

## Styling

- Fluid spacing tokens are prefixed `space-`: `p-space-s`, `gap-space-m`, `py-space-2xl-3xl`. The prefix keeps them apart from Tailwind's sizing scales, so `max-w-xs` stays Tailwind's 20rem container.
