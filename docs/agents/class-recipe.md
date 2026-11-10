# Class recipe

Variant classes use `@lynstack/class-recipe`. Docs: https://lynstack.github.io/recipe/class-recipe/installation/

- Import `cx`, `cva`, `sva` from `src/libs/classRecipe/recipe.ts`, never from the package. The local ones merge Tailwind conflicts with tailwind-merge.
- `cx`: join classes (clsx-style inputs).
- `cva`: one element with variants. `sva`: multi-part components, keyed by `slots`.
- Always set `variants`, even if empty (`variants: {}`).
- Set `defaultVariants` for every non-boolean variant, or callers must pass it.
- Compound variants: `{ variants: { size: 'md' }, className: '...' }` (`sva`: `classNames` keyed by slot).
- Pass extra classes through the recipe, not around it: `button({ size, className })`, `card({ classNames: { body: '...' } })`.
- Prop types: `VariantsOf<typeof recipe>` (`import type { VariantsOf } from '@lynstack/class-recipe'`, the only direct package import).
- `null` is not a valid variant value; use `''` for no classes.
