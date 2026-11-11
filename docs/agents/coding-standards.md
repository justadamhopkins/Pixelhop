# Coding standards

## React

- Each component lives in its own named folder, e.g. `Button/`.
- The folder's entry point is `index.ts`.
- Export the component and its props type from `index.ts`, e.g. `export { Button, type IButtonProps } from './Button';`.
- Prefer composition over inheritance.
- Use a single component with props by default. Use the compound pattern (e.g. `Tabs`, `Tabs.List`, `Tabs.Panel`) when several parts share state and consumers need to control their order or layout.

## Styling

- Fluid spacing tokens are prefixed `space-`: `p-space-s`, `gap-space-m`, `py-space-2xl-3xl`. The prefix keeps them apart from Tailwind's sizing scales, so `max-w-xs` stays Tailwind's 20rem container.
- Widths and containers use rem: the container tokens (`max-w-site`, `max-w-content`) or an arbitrary rem value (`max-w-[20rem]`).
