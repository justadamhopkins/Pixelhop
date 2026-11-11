# Coding standards

## React

- Each component lives in its own named folder, e.g. `Button/`.
- The folder's entry point is `index.ts`.
- Export the component and its props type from `index.ts`, e.g. `export { Button, type IButtonProps } from './Button';`.
- Prefer composition over inheritance.
- Use a single component with props by default. Use the compound pattern (e.g. `Tabs`, `Tabs.List`, `Tabs.Panel`) when several parts share state and consumers need to control their order or layout.

## Styling

- Widths and containers use rem: the container tokens (`max-w-site`, `max-w-content`) or an arbitrary rem value (`max-w-[20rem]`).
- Never size widths with spacing names (`max-w-xs`, `w-xl`). Spacing tokens take priority over Tailwind's container sizes, so `max-w-xs` resolves to `--spacing-xs` (12 to 15px), not 20rem.
