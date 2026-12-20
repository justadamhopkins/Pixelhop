# Project structure

- Components follow Atomic Design: `src/components/_atoms`, `_molecules`, `_organisms`, `_templates`. Shared app shell in `src/components/core`. Non-visual helper components (no markup, no styles, except `VisuallyHidden`) in `src/components/utilities`.
- Feature layer: `src/features` (`@features/*`): page machinery, page definitions and domain modules. See [Features](features.md).
- Variant classes: `src/libs/classRecipe`, see [Class recipe](class-recipe.md).
- `src/helpers` (`@helpers/*`): project-specific utilities that know this app's types, such as `adapters/navigation.ts`. `src/utils` (`@utils/*`): generic utilities that could move to another project unchanged. `src/hooks` (`@hooks/*`): shared generic hooks, such as `useMediaQuery`.
- Server actions: `src/actions` (`@actions/*`), thin `'use server'` entry points that call services. `src/services` (`@services/*`): server work such as sending email, which throws on failure. Third-party clients in `src/libs` (`@libs/*`), such as `getResend`.
- Env vars: Varlock, schema in `.env.schema`, parsed in `src/utils/env.ts`.
- Test setup and render helpers: `src/tests`.
- Storybook: `pnpm sb:dev` (port 6006).
