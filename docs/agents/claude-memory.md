# Claude memory export

Component conventions agreed on `feat/atoms`, `feat/molecules` and later work (2026-11-12 to 2026-11-15), exported from Claude Code's project memory so other machines can load them.

## How to import

In Claude Code on the other machine, from this repo, say:

> Read `docs/agents/claude-memory.md` and save each memory in it to your project memory, updating any existing memory that covers the same rule.

Or by hand: create each file below in `~/.claude/projects/<project-folder>/memory/` with the content shown, and put the index lines in that folder's `MEMORY.md`. `<project-folder>` is the repo's absolute path with `/` and `.` replaced by `-`.

## Index (`MEMORY.md`)

```markdown
- [Variants naming](variants-naming.md) — recipe exports end in `Variants`, not `Recipe`
- [Variant option naming](variant-option-naming.md) — `variant` is colour only: primary/secondary/tertiary, onInk, accentPink; size/layout axes for the rest
- [Variants type colocated](variants-type-colocated.md) — `<Name>.variants.ts` exports `T<Name>Variants`; components import it, not `VariantsOf`
- [No className prop](no-classname-prop.md) — never accept `className`; `TWithoutClassName` / `TPolymorphicProps` handle it centrally
- [Native children props](native-children-props.md) — use React native prop types for children, not `children: ReactNode`
- [Colours in primary variant](colours-in-primary-variant.md) — no colours in recipe `base`; they live in `primary` and every sibling option
- [Size with padding](size-with-padding.md) — padding not min-height (rare cases only); never max-height or fixed width/height; buttons min-w-24
- [Client wrapper pages](client-wrapper-pages.md) — compounds may use context in `<Name>Provider.tsx` ('use client'); the root stays a server component, so no client wrapper is needed
- [Explicit props over spread](explicit-props-over-spread.md) — pass props by name; only spread `{...rest}` when more than 7 props
- [Variant maps not ternaries](variant-maps-not-ternaries.md) — derive child variants with a module-level `as const satisfies Record<…>` map, not inline ternaries
- [Inline static classes](inline-static-classes.md) — classes that never vary go inline in `className`, not a constant or recipe
- [Componentise list items](componentise-list-items.md) — `ListRenderer` items are their own component: local if not reused, atomic folder if reused
- [Named JSX conditions](named-jsx-conditions.md) — conditions on 2+ variables go in one `has`/`is` variable, not inline in JSX
```

## `variants-naming.md`

```markdown
---
name: variants-naming
description: 'Class recipe exports in <Name>.variants.ts are named <name>Variants, never <name>Recipe'
metadata:
  type: feedback
---

Recipe functions exported from `<Name>.variants.ts` end in `Variants` (`browserFrameVariants`, `buttonVariants`), not `Recipe`.

**Why:** User asked for the rename on feat/atoms (2026-11-12) so the export name matches the `.variants.ts` file.
**How to apply:** Any new atom/molecule/organism recipe. Related: [[native-children-props]], [[colours-in-primary-variant]].
```

## `variant-option-naming.md`

```markdown
---
name: variant-option-naming
description: 'Fixed camelCase vocabulary for recipe variant options — primary/secondary/tertiary, on<Token> (onInk), accent<Colour>; non-colour options go on size/layout axes'
metadata:
  type: feedback
---

`variant` sets colour only, and its option keys are camelCase from a fixed list:

- Emphasis: `primary` (default), `secondary` (the bg-surface/paper version), `tertiary`.
- Background context: `on<Token>` (`onInk`, `onPrimary`), combined if needed (`secondaryOnInk`).
- Decorative colours: `accent<Colour>`, named after the theme token (`accentPink`, `accentGreen`, `accentBlue`).

Non-colour options get their own axis: `size` (sm/md/lg, or display/h2/h3 for Heading), `layout` (Logo full/mark/wordmark), booleans as `is*`/`has*`. Never invent names like `paper`, `reversed`, `large`. Full table in `docs/agents/atomic-design.md` under "Variant naming".

**Why:** User (2026-11-12) wanted consistent names (primary, secondary, onInk…) instead of ad-hoc ones (paper, pink, on-ink, reversed). They chose `onInk` as a variant option over a separate surface axis, and token-named accents in `variant` over a separate accent axis.
**How to apply:** Any new or edited component variant. Related: [[colours-in-primary-variant]], [[variants-naming]], [[variants-type-colocated]].
```

## `variants-type-colocated.md`

```markdown
---
name: variants-type-colocated
description: Each <Name>.variants.ts exports its own T<Name>Variants = VariantsOf<typeof <name>Variants> type; components import it instead of calling VariantsOf
metadata:
  type: feedback
---

The variant prop type lives next to the recipe: `<Name>.variants.ts` ends with `export type T<Name>Variants = VariantsOf<typeof <name>Variants>;` (e.g. `TEyebrowVariants`). The component imports `type T<Name>Variants` from `./<Name>.variants` and never imports `VariantsOf` itself.

**Why:** User request on feat/atoms (2026-11-12): keep the type colocated with the variants it describes.
**How to apply:** Every new or edited component recipe. Related: [[variants-naming]], [[colours-in-primary-variant]], [[native-children-props]].
```

## `no-classname-prop.md`

```markdown
---
name: no-classname-prop
description: 'Components never accept className; use TWithoutClassName from @typings/utils (TPolymorphicProps already applies it), never hand-written className?: never'
metadata:
  type: feedback
---

Components must never be restyled by passing `className`. `TPolymorphicProps` (`src/types/polymorphic.ts`) drops `className` itself. Non-polymorphic components wrap native props in `TWithoutClassName<ComponentPropsWithoutRef<'x'>>` from `@typings/utils`. Never repeat `& { className?: never }` per component.

**Why:** User (2026-11-12): "i never want to override by passing classNames about". Appearance changes go through variants only. Centralising the exclusion means a new component can't forget it.
**How to apply:** Every component props type. Related: [[native-children-props]], [[colours-in-primary-variant]], [[variants-type-colocated]].
```

## `native-children-props.md`

```markdown
---
name: native-children-props
description: "Type component children via React's native props (PropsWithChildren / ComponentProps), not a hand-written children: ReactNode"
metadata:
  type: feedback
---

Don't declare `children: ReactNode` in component props. Use React's native prop types that already carry children, e.g. `TWithoutClassName<ComponentPropsWithoutRef<'span'>>` / `PropsWithChildren<…>` (or `TPolymorphicProps` for polymorphic atoms). See [[no-classname-prop]].

**Why:** User request on feat/atoms (2026-11-12): reuse native element prop typings instead of re-declaring children.
**How to apply:** Every component props type. Related: [[variants-naming]].
```

## `colours-in-primary-variant.md`

```markdown
---
name: colours-in-primary-variant
description: Atomic design components keep no colour classes in recipe base; colours live in the primary variant (and every other option of that variant)
metadata:
  type: feedback
---

In every atomic design component recipe, colour classes (bg-, text-, border-<colour>, fill-, stroke-, shadow-<colour>, and their hover:/disabled:/aria-/before: forms) are not in `base`. They live in the `primary` option of `variant`, and every other option of that variant sets the same properties itself. `variant` is the only colour axis (Logo's old `tone` axis was merged into it; see [[variant-option-naming]]). Hard-coded colour classes in the TSX move into the recipe too.

**Why:** User request on feat/atoms (2026-11-12): `base` holds structure only, so a new colour scheme is just a new variant option.
**How to apply:** Any new or edited component under `src/components/_*`. Related: [[variants-naming]], [[native-children-props]].
```

## `size-with-padding.md`

```markdown
---
name: size-with-padding
description: Size components with padding (content + padding + border), not min-height; min-height only in rare cases; never max-height or fixed width/height
metadata:
  type: feedback
---

Component size comes from content, padding and border. Don't size with `min-h-*`: convert a design's min-height to vertical padding, i.e. (height − 2×border − line-height × font size) / 2 at the smallest fluid font size (Button lg `py-3.25`, md `py-2.25`; NavLink md `py-1.75`; TextLink `py-2.5`). Use `min-h-*` only in rare cases where padding can't do it. Never set `max-h-*`, or fixed `w-*`/`h-*` on components. A `min-w-*` floor is fine (buttons have `min-w-24`, 96px).

**Why:** User (2026-11-14): Button used `min-h-14 px-6` copied from the boards; they want padding so components grow with fluid type, a 96px button min width, min-height only rarely, and no max heights or fixed sizes.
**How to apply:** Every component recipe in code and every component on the design boards. Related: [[colours-in-primary-variant]], [[variant-option-naming]].
```

## `client-wrapper-pages.md`

```markdown
---
name: client-wrapper-pages
description: "Compound molecules keep their context in <Name>Provider.tsx ('use client'); the root stays a server component, so pages need no client wrapper"
metadata:
  type: project
---

Compound components may use React context (via `@utilities/createContext`, copied from Speech-Hoppy). Put the shared context in `<Name>Provider.tsx` (`'use client'`) next to the root. The root file stays a server component so server code can use its dot parts and pass `as={Link}`; pages no longer need a client wrapper for these cards.

**Why:** the user chose this over an `href`-prop API or CSS `data-layout` tricks when ProjectCard moved to context (2026-11-15). Server code can't dot into a `'use client'` module, so the provider split (2026-11-25) keeps the root on the server.
**How to apply:** don't avoid context in compound components just because of Server Components. Put the context in `<Name>Provider.tsx` beside the root, and have the root render the provider around its card.
```

## `explicit-props-over-spread.md`

```markdown
---
name: explicit-props-over-spread
description: Pass props explicitly instead of spreading {...rest}; only spread when more than 7 props would be passed
metadata:
  type: feedback
---

Be explicit with props: destructure them and pass each one by name (`<SectionLayout variant={variant} size={size}>`) rather than forwarding `{...rest}`. Only spread `{...rest}` when more than 7 props would otherwise be passed.

**Why:** the user's stated preference (2026-11-23), raised while reviewing organisms that forwarded `...rest` into `SectionLayout`. Explicit props show at a glance what a component actually passes down.
**How to apply:** when writing or refactoring components (organisms forwarding to `SectionLayout`, molecules wrapping atoms), list the forwarded props by name. Count the props being passed; if it's 7 or fewer, no spread. More than 7 (e.g. forwarding all native element attributes), `{...rest}` is fine. Related: [[no-classname-prop]].
```

## `variant-maps-not-ternaries.md`

````markdown
---
name: variant-maps-not-ternaries
description: 'Map one variant to another with a module-level object map (as const satisfies Record<…>), never an inline ternary in JSX'
metadata:
  type: feedback
---

When a component derives a child's variant from its own (e.g. ProcessStep's `accentYellow` → Tile `secondary`), use an object map declared outside the component body, not an inline ternary like `variant={variant === 'accentYellow' ? 'secondary' : 'primary'}`.

```ts
const tileVariantMap = {
  primary: 'primary',
  accentYellow: 'secondary',
} as const satisfies Record<
  NonNullable<TProcessStepVariants['variant']>,
  TTileProps['variant']
>;
// in the component: default the prop (`variant = 'primary'`), then `variant={tileVariantMap[variant]}`
```

**Why:** the user (2026-11-23) finds maps more scalable: adding a variant option is one line, and `satisfies Record<…>` makes TypeScript flag any option missing from the map.
**How to apply:** any variant-to-variant mapping in components, showcases and organisms (e.g. section variant → heading `primary`/`onInk`). Name it `<target>VariantMap`, keep it at module level, and type it with `satisfies Record<source union, target type>`. Related: [[variant-option-naming]], [[explicit-props-over-spread]].
````

## `inline-static-classes.md`

```markdown
---
name: inline-static-classes
description: Class strings that never vary go inline in className, not in a module-level constant or a recipe
metadata:
  type: feedback
---

Write class strings that never vary directly in `className="..."`. Don't hoist them to a constant (`const LIST_CLASSES = '...'`) or wrap them in a recipe with a placeholder variant.

**Why:** the user's stated preference (2026-11-24), on seeing `LIST_CLASSES` in `ProjectList.Items`. Reason not given.
**How to apply:** any element whose classes don't depend on props. This overrides the class-recipe skill's "module-level constants" advice; `docs/agents/class-recipe.md` was updated to match. Variant-dependent classes still belong in a recipe. Related: [[colours-in-primary-variant]], [[variant-maps-not-ternaries]].
```

## `componentise-list-items.md`

```markdown
---
name: componentise-list-items
description: ListRenderer items are their own component — local to the list if not reused, in an atomic folder if reused
metadata:
  type: feedback
---

Make the item rendered by `ListRenderer` its own component, with its own variants, rather than writing the item markup inline in `render`.

- Used by one component only: keep it local, in `<Component>/components/<Item>/` (e.g. `ProcessStepList/components/ProcessStepItem/`, `TileGrid/components/TileItem/`).
- Going to be reused elsewhere: put it in the matching atomic folder (`_atoms`, `_molecules`, `_organisms`).

**Why:** the user's stated preference (2026-11-24), after `ProcessStepItem` was extracted from `ProcessStepList`. Reason not given.
**How to apply:** when writing or refactoring a `ListRenderer`, `render` should return the item component with props passed by name. The item recipe owns classes that depend on the item (e.g. `hasArrow`). Related: [[explicit-props-over-spread]], [[inline-static-classes]], [[variants-type-colocated]].
```

## `named-jsx-conditions.md`

````markdown
---
name: named-jsx-conditions
description: Conditions combining 2+ variables are stored in one has/is variable above the return, not written inline in JSX
metadata:
  type: feedback
---

When a JSX condition combines two or more variables, store it in a variable prefixed `has` or `is` before the return, and use that single variable in the JSX where possible.

```tsx
const hasActionRow = Boolean(intro || children);
// {hasActionRow && (…)} instead of {(intro || children) && (…)}
```

**Why:** the user's stated preference (2026-11-25), on seeing `{(intro || children) && (` in `Hero`. Reason not given.
**How to apply:** any `&&`, `||` or ternary condition in JSX using 2+ variables. A single-variable check (`{intro && …}`) can stay inline. Related: [[variant-maps-not-ternaries]].
````
