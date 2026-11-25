# Project structure

- Components follow Atomic Design: `src/components/_atoms`, `_molecules`, `_organisms`, `_templates`. Shared app shell in `src/components/core`. Non-visual helper components (no markup, no styles, except `VisuallyHidden`) in `src/components/utilities`.
- Variant classes: `src/libs/classRecipe`, see [Class recipe](class-recipe.md).
- Env vars: Varlock, schema in `.env.schema`, parsed in `src/utils/env.ts`.
- Test setup and render helpers: `src/tests`.
- Storybook: `pnpm sb:dev` (port 6006).
