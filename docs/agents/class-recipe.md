# Class recipe

Variant classes use `@lynstack/class-recipe`. Full rules and examples: the `class-recipe` skill (`.agents/skills/class-recipe/SKILL.md`). Docs: https://lynstack.github.io/recipe/class-recipe/installation/

- Import `cx`, `cva`, `sva` from `src/libs/classRecipe/recipe.ts`, never from the package. The local ones merge Tailwind conflicts with tailwind-merge.
- `cva`: one element with variants. `sva`: several elements sharing variants, keyed by `slots`.
- Always set `variants`, even if empty (`variants: {}`).
- Set `defaultVariants` for every non-boolean variant, or callers must pass it.
- `null` is not a valid variant value; use `''` (or `{}` in `sva`) for an option with no classes.

## Do

- Set each CSS property of an element in one place: `base` or one variant, never both.
- Shared classes in `base`; classes that differ go in every option of the variant.
- When several props set the same property, derive one variant in the component (e.g. `state: idle | loading | disabled`).
- A property that depends on two variants lives only in compound variants: `{ variants: { size: 'sm', iconOnly: true }, className: 'w-8' }` (`sva`: `classNames` keyed by slot).
- Use `sva` when the same variants style more than one element.
- Share classes and variants with `composes`, not by copying config. The composing recipe only sets properties the composed one leaves alone.
- Write the config inline in `cva(…)` / `sva(…)`. Fix every warning about undeclared names.
- Prop types: `VariantsOf<typeof recipe>` (`import type { VariantsOf } from '@lynstack/class-recipe'`, the only direct package import).
- Use `cx` only to add classes that set new properties: `cx(classNames.label, loading && 'invisible')`.

## Don't

- Override a recipe with `className` or `classNames`. Add a variant option instead (`size: 'compact'`, not `className: 'px-2'`).
- Set again a property a composed recipe sets.
- Use compound variants to override a variant.
- Pick classes with lookup objects or ternaries. Use a recipe.
