# Coding standards

## React

- Each component lives in its own named folder, e.g. `Button/`.
- The folder's entry point is `index.ts`.
- Export the component and its props type from `index.ts`, e.g. `export { Button, type IButtonProps } from './Button';`.
- Prefer composition over inheritance.
- Use a single component with props by default. Use the compound pattern (e.g. `Tabs`, `Tabs.List`, `Tabs.Panel`) when several parts share state and consumers need to control their order or layout.
- Compound components:
  - Each part lives in its own folder under `components/` inside the root component's folder, e.g. `ProjectCard/components/Media/Media.tsx` with its own `index.ts`.
  - The root file keeps the shared context at the top (built with `@utilities/createContext`) and attaches parts by assignment: `ProjectCard.Media = Media;`. Don't use `Object.assign`.
  - Pages render compounds that use context inside a per-page `'use client'` wrapper.

## Styling

- Fluid spacing tokens are prefixed `space-`: `p-space-s`, `gap-space-m`, `py-space-2xl-3xl`. The prefix keeps them apart from Tailwind's sizing scales, so `max-w-xs` stays Tailwind's 20rem container.
