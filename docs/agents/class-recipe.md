# Class recipe

Variant classes use `@lynstack/class-recipe`. Full rules and examples: the `class-recipe` skill (`.agents/skills/class-recipe/SKILL.md`). Docs: https://lynstack.github.io/recipe/class-recipe/installation/

- Import `cx`, `cva`, `sva` from `src/libs/classRecipe/recipe.ts`, never from the package. The local ones merge Tailwind conflicts with tailwind-merge.
- `cva`: one element with variants. `sva`: several elements sharing variants, keyed by `slots`.
- Name each recipe export `<name>Variants` (`buttonVariants`, `browserFrameVariants`), never `<name>Recipe`.
- Never put colour classes in `base` (`bg-*`, `text-<colour>`, `border-<colour>`, `fill-*`, `stroke-*`, `shadow-<colour>`, `before:bg-current`, and their `hover:`/`active:`/`disabled:`/`aria-[…]:` forms). Put them in the `primary` option of `variant`, and every sibling option sets its own. Sizes and widths (`border-3`, `text-body`, `shadow-md`) are not colours. In `sva`, put them in the slots of each option. `variant` is only for colour, so non-colour options go on `size` or `layout` (see [Variant naming](atomic-design.md#variant-naming)).
- Always set `variants`, even if empty (`variants: {}`).
- Set `defaultVariants` for every non-boolean variant, or callers must pass it.
- `null` is not a valid variant value; use `''` (or `{}` in `sva`) for an option with no classes.

## Do

- Set each CSS property of an element in one place: `base`, one variant, or compound variants. Never in two of them that can apply together, and never in two variants.
- Shared classes in `base`; classes that differ go in every option of the variant.
- When several props set the same property, derive one variant in the component (e.g. `state: idle | loading | disabled`).
- A property that depends on two variants lives only in compound variants: `{ variants: { size: 'sm', iconOnly: true }, className: 'w-8' }` (`sva`: `classNames` keyed by slot).
- Use `sva` when the same variants style more than one element.
- Share classes and variants with `composes`, not by copying config. The composing recipe only sets properties the composed one leaves alone.
- Write the config inline in `cva(…)` / `sva(…)`. A config declared before the call must be `as const`. Fix every warning about undeclared names.
- Inline class strings that never vary in `className`. No recipe, and no module-level constant.
- Prop types: export the type from the variants file, under the recipe: `export type TEyebrowVariants = VariantsOf<typeof eyebrowVariants>;` (`import { type VariantsOf } from '@lynstack/class-recipe'`, the only direct package import). Components import `type TEyebrowVariants` from `./Eyebrow.variants`, never `VariantsOf`.
- Use `cx` only to add classes that set new properties: `cx(classNames.label, loading && 'invisible')`.

## Don't

- Override a recipe with `className` or `classNames`. Add a variant option instead (`size: 'compact'`, not `className: 'px-2'`).
- Set again a property a composed recipe sets. Add the option to the composed recipe, or move the property out of it into each recipe that composes it.
- Use compound variants to override a variant. Move the property out of the variant and set it only in compound variants.
- Pick classes with lookup objects or ternaries. Use a recipe.
