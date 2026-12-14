# Form elements implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Generic form atoms and molecules matching the contact page design, powered by Base UI and Formisch, shown on `/foundations`.

**Architecture:** Atoms wrap Base UI `Field`/`Input`/`RadioGroup`/`Radio` and know nothing about Formisch. `*Field` molecules compose `FormField` with a control and take Formisch field props. `FormErrorSummary`, `FormAlert` and `FormSubmitButton` are the form-level molecules. The actual contact form is built later on the feature layer.

**Tech Stack:** Next.js 16, React 19, Tailwind 4, `@base-ui/react` 1.8.0, `@formisch/react`, `valibot`, `@lynstack/class-recipe` via `@libs/classRecipe/recipe`.

**Spec:** `docs/superpowers/specs/2026-12-14-form-elements-design.md`

**Reference implementation:** `/Users/adamhopkins/Documents/1.Repos/1.personal/SpeechHoppy/src/components/_atoms/form` and `_molecules/form`. Port its structure, not its tokens or naming (`PRIMARY` → `primary`, `inputVariants.ts` → `Input.variants.ts`).

## Global constraints

- Recipe files are `<Name>.variants.ts`, exporting `<name>Variants` and `T<Name>Variants` (`VariantsOf` imported from `@lynstack/class-recipe`, `cva`/`sva` from `@libs/classRecipe/recipe`). Read the `class-recipe` skill before the first recipe.
- `variant` is colour only, option `primary` as default. No colour classes in `base`. Always set `variants` and `defaultVariants`.
- No `className` prop: wrap native/Base UI props in `TWithoutClassName<…>` (`@typings/utils`). Children typed with `PropsWithChildren` or native prop types, never `children: ReactNode`.
- Booleans `is`/`has`. Single values (label text, title) are named `string` props.
- Size with padding, never fixed `h-*`/`w-*`/`max-h-*`. Components set no external margin.
- Tokens: `bg-retro-surface` (cream), `text-retro-ink`/`border-retro-ink`, `bg-retro-primary` (yellow focus fill), `bg-retro-accent-pink` (checked chip), `bg-retro-error` (orange), `border-retro` (3px), `rounded-retro-frame` (14px), `rounded-retro-card` (18px), `rounded-retro-pill`, `focus-ring-retro`, `type-retro-label-s` (14px), `type-retro-small` (15px), `type-retro-body` (17px), `type-retro-title-s`.
- No hard-coded copy in any component.
- No tests or Storybook stories. Each task is verified by `pnpm typecheck`, `pnpm lint` and looking at https://pixelhop.localhost/foundations (`pnpm dev`).
- Commits: conventional, no `Co-Authored-By` or AI attribution lines.
- Use the Formisch MCP (`get_doc` with framework `react`, pages `react/guides/base-ui`, `react/guides/input-components`) and the Base UI docs for 1.8.0 when an API detail is unclear.

## Review focus

1. Invalid and focused at the same time: the field stays orange and shows the focus outline. Checked in Task 2's showcase.
2. Chips with the keyboard: one tab stop, arrow keys move and select, Space selects, the focus ring shows on the chip. Checked in Task 3.
3. Long label, error and hint text at 320px width: text wraps, chips wrap onto new rows, nothing overflows the field. Checked in Task 8.
4. Double submit while sending: clicking `FormSubmitButton` with `isSending` does not submit again. Checked in Task 7.
5. Screen reader wiring: each input's accessible description includes its error and hint, the radio group is named by its legend, invalid fields expose `aria-invalid`. Checked in Task 8 with the browser's accessibility tree.

---

### Task 1: Setup (dependencies, skills, MCP, docs, types)

**Files:**

- Modify: `package.json`, `pnpm-lock.yaml`, `.mcp.json`, `skills-lock.json`, `AGENTS.md`, `docs/agents/atomic-design.md`
- Create: `.agents/skills/formisch/`, `.agents/skills/valibot/`, symlinks `.claude/skills/formisch`, `.claude/skills/valibot`, `docs/agents/forms.md`, `src/types/form.ts`

**Interfaces:**

- Produces: `TFormFieldPath` and `TFieldErrors` from `@typings/form`.

- [ ] **Step 1: Install dependencies**

Run: `pnpm add @formisch/react@1.1.1 valibot@1.5.0`
Expected: both appear in `dependencies` with exact versions (repo pins exact versions).

- [ ] **Step 2: Install skills**

Copy `SpeechHoppy/.agents/skills/formisch` and `SpeechHoppy/.agents/skills/valibot` into `.agents/skills/`. Create symlinks `.claude/skills/formisch -> ../../.agents/skills/formisch` and `.claude/skills/valibot -> ../../.agents/skills/valibot` (same pattern as `class-recipe`). Copy the `formisch` and `valibot` entries from SpeechHoppy's `skills-lock.json` into this repo's `skills-lock.json`, keeping keys sorted.

- [ ] **Step 3: Add the Formisch MCP to `.mcp.json`**

Add beside `traits`: `"formisch": { "type": "http", "url": "https://formisch.dev/mcp" }`.

- [ ] **Step 4: Create `src/types/form.ts`**

```ts
import { type RequiredPath } from '@formisch/react';

import { type TNonEmptyArray } from './utils';

export type TFormFieldPath = RequiredPath;

export type TFieldErrors = TNonEmptyArray<string> | null;
```

Check `RequiredPath` is exported by `@formisch/react` 1.1.1; SpeechHoppy's `useFormSubmission.ts` imports it.

- [ ] **Step 5: Docs**

- `docs/agents/atomic-design.md`, in the import rule exceptions sentence, add: form atoms (`src/components/_atoms/form`) import `Icon` for the error and arrow icons (agreed 2026-12-14).
- `docs/agents/forms.md`: forms use Formisch with Valibot schemas; load the `formisch` and `valibot` skills and use the Formisch MCP for docs. Structure section listing the atoms and molecules from the spec and how a feature form composes them: render each `*Field` inside a Formisch `<Field>`, spread `field.props`, pass `input` and `errors`; `RadioChipField` takes `field.input` as `value` and `field.onChange` as `onValueChange`. State that the forms themselves are feature-layer components and need `'use client'`.
- `AGENTS.md`: add `- [Forms](docs/agents/forms.md)` to the More list.

- [ ] **Step 6: Verify**

Run: `pnpm typecheck && pnpm lint`
Expected: both pass.

- [ ] **Step 7: Commit**

```bash
git add package.json pnpm-lock.yaml .mcp.json skills-lock.json .agents/skills/formisch .agents/skills/valibot .claude/skills/formisch .claude/skills/valibot AGENTS.md docs/agents src/types/form.ts
git commit -m "chore: add formisch and valibot with skills, mcp and form docs"
```

---

### Task 2: Text control atoms (`Label`, `Input`, `Textarea`, `FieldHint`, `FieldError`)

**Files:**

- Create under `src/components/_atoms/form/`: `Label/{Label.tsx,Label.variants.ts,index.ts}`, `Input/{Input.tsx,Input.variants.ts,index.ts}`, `Textarea/{Textarea.tsx,index.ts}`, `FieldHint/{FieldHint.tsx,FieldHint.variants.ts,index.ts}`, `FieldError/{FieldError.tsx,FieldError.variants.ts,index.ts}`
- Create: `src/app/foundations/FormShowcase.tsx`
- Modify: `src/app/foundations/page.tsx`

**Interfaces:**

- Consumes: `TFieldErrors` (`@typings/form`), `Icon` (`@atoms/Icon`).
- Produces:
  - `Label({ isOptional?: boolean; variant?; children })`: renders `Field.Label`. `labelVariants` is an `sva` with slots `root` and `optional`, exported so `RadioChipField` can style its legend with it.
  - `Input(props: TWithoutClassName<ComponentProps<typeof BaseInput>> & Pick<TInputVariants, 'variant'>)`
  - `Textarea(props: TWithoutClassName<ComponentProps<'textarea'>> & Pick<TInputVariants, 'variant'>)`, default `rows={6}`.
  - `FieldHint({ variant?; children })`: renders `Field.Description`.
  - `FieldError({ errors: TFieldErrors; variant? })`: renders `Field.Error` with `match={!isNull(errors)}`, an `Icon name="error"` and `errors?.[0]`.

- [ ] **Step 1: `Label` + recipe**

`root`: `type-retro-label-s` (800, uppercase, +0.02em). `optional` slot: 600 weight, `normal-case`, `tracking-normal`. With `isOptional` render `<span className={classes.optional}> (optional)</span>` after children. Colour `text-retro-ink` in `primary`. Port `SpeechHoppy/.../Label/Label.tsx`.

- [ ] **Step 2: `Input` + recipe**

`inputVariants` (`cva`):

- `base`: `w-full rounded-retro-frame border-retro px-4 py-3.5 type-retro-body font-semibold outline-offset-3 focus-visible:outline-3`, plus the `isMultiline` axis below.
- `variant.primary`: `border-retro-ink bg-retro-surface text-retro-ink caret-retro-ink placeholder:text-retro-ink/55 outline-retro-ink focus-visible:bg-retro-primary data-invalid:bg-retro-error`. `data-invalid` must win over `focus-visible` (Review focus 1): put the invalid fill last or use `data-invalid:focus-visible:bg-retro-error`.
- `isMultiline`: `true` → `min-h-40 leading-1.5 resize-y`, `false` → `resize-none`. Default `false`.

The design field is 56px tall with a 3px border. Work out `py` from the rule in `docs/agents/atomic-design.md`: (56 − 6 − line height) / 2 at 17px.

- [ ] **Step 3: `Textarea`**

Port `SpeechHoppy/.../Textarea/Textarea.tsx`: `Field.Control` with `render={<textarea rows={rows} {...rest} />}`, `className={inputVariants({ variant, isMultiline: true })}`.

- [ ] **Step 4: `FieldHint` and `FieldError` + recipes**

`FieldHint`: `type-retro-small font-semibold`, `text-retro-ink` in `primary`.
`FieldError`: `sva` slots `root` (`flex items-center gap-2 type-retro-small font-extrabold`) and `icon` (`Icon size="md"`, 24px; the design's is 20px, and if 24px looks too big, ask before adding an `Icon` size). The design's icon is an ink circle with a pink mark; check `error.inline.svg` matches. If it doesn't, ask before changing it.

- [ ] **Step 5: Start `FormShowcase`**

`'use client'` file following `DialogShowcase.tsx`. Section "Form atoms": each atom wrapped in a Base UI `Field.Root` (import `Field` from `@base-ui/react/field` in the showcase only) for these states: idle input; input with placeholder; optional label; input with hint; textarea; invalid input (`Field.Root invalid`) with `FieldError errors={['Enter your name.']}`. Render `<FormShowcase />` in `page.tsx` after `<DialogShowcase />`.

- [ ] **Step 6: Verify**

Run: `pnpm typecheck && pnpm lint`. Open `/foundations`. Check:

- the input looks like the design (cream, 3px ink border, 14px radius, about 56px tall)
- Tab in turns it yellow with a 3px outline offset 3px
- invalid is orange, and stays orange when focused
- the error row has the icon then the text

- [ ] **Step 7: Commit**

```bash
git add src/components/_atoms/form src/app/foundations
git commit -m "feat: add form label, input, textarea, hint and error atoms"
```

---

### Task 3: `RadioChipGroup` atom

**Files:**

- Create: `src/components/_atoms/form/RadioChipGroup/{RadioChipGroup.tsx,RadioChipGroup.variants.ts,index.ts}`, `src/components/_atoms/form/RadioChipGroup/components/Item/{Item.tsx,index.ts}`
- Modify: `src/app/foundations/FormShowcase.tsx`

**Interfaces:**

- Produces:
  - `RadioChipGroup({ value: string; onValueChange: (value: string) => void; name?: string; variant?; children; ...accessibleName })`: `'use client'`, renders Base UI `RadioGroup`. `TAccessibleName` as in SpeechHoppy's `ToggleGroup` (`aria-labelledby` or `aria-label`), optional because inside a `Fieldset` the legend names it.
  - `RadioChipGroup.Item({ value: string; label: string })`: a `<label>` chip wrapping `Radio.Root` + `Radio.Indicator`, then the `label` text.

- [ ] **Step 1: Recipe**

`radioChipGroupVariants` (`sva`), slots:

- `root`: `flex flex-wrap gap-2.5`
- `item`: `inline-flex items-center gap-2.5 rounded-retro-pill border-retro px-4.5 py-3 type-retro-label-s cursor-pointer`. Take `py` from a 48px height with a 3px border.
- `radio`: 18px circle, `border-2`
- `indicator`: inner dot

`primary` puts the colours on each slot: item `border-retro-ink text-retro-ink has-data-checked:bg-retro-accent-pink has-focus-visible:focus-ring-retro`, radio `border-retro-ink bg-retro-surface`, indicator `bg-retro-ink`. Check Base UI 1.8's checked data attribute name (`data-checked`) in its docs.

- [ ] **Step 2: Components**

Port the shape of `SpeechHoppy/.../ToggleGroup/ToggleGroup.tsx` and `components/Item/Item.tsx`. `RadioGroup` takes `value` and `onValueChange` directly (single value, so no array unwrapping). `RadioChipGroup.Item = Item;`.

- [ ] **Step 3: Showcase**

Add a "Radio chips" block with `useState('')` and items New site / Replace my site / Rebrand / Not sure yet, `aria-label="What do you need?"`.

- [ ] **Step 4: Verify**

Run: `pnpm typecheck && pnpm lint`. On `/foundations`, check Review focus 2:

- one tab stop into the group
- arrow keys move between chips and select them
- the checked chip is pink
- the focus ring shows on the chip itself, not just on the small dot

- [ ] **Step 5: Commit**

```bash
git add src/components/_atoms/form/RadioChipGroup src/app/foundations/FormShowcase.tsx
git commit -m "feat: add radio chip group atom"
```

---

### Task 4: `FormField`, `TextField`, `TextareaField` molecules

**Files:**

- Create under `src/components/_molecules/form/`: `FormField/{FormField.tsx,FormField.variants.ts,index.ts}`, `TextField/{TextField.tsx,index.ts}`, `TextareaField/{TextareaField.tsx,index.ts}`
- Modify: `src/app/foundations/FormShowcase.tsx`

**Interfaces:**

- Consumes: Task 2 atoms, `TFieldErrors`.
- Produces:
  - `IFormFieldProps { label: string; isOptional?: boolean; hint?: string; errors: TFieldErrors }` + `children` (the control). Renders `Field.Root invalid={!isNull(errors)}` with `Label`, `FieldError`, children, then `FieldHint` if `hint` is set. `root` slot: `flex min-w-0 flex-col gap-2`.
  - `ITextFieldProps extends FieldElementProps { input: string | undefined; errors: TFieldErrors; label: string; isOptional?: boolean; hint?: string; type?: 'text' | 'email' | 'tel' | 'url'; autoComplete?: string; placeholder?: string }`. Passes `value={input ?? ''}` and `required={!isOptional}`.
  - `ITextareaFieldProps`: same as `ITextFieldProps` without `type`, plus `rows?: number`.

- [ ] **Step 1: `FormField`**

Port `SpeechHoppy/.../FormField/FormField.tsx` with the order changed to label, error, control, hint. Check `isNull` exists in `@utils/primitives` (else use `errors !== null`).

- [ ] **Step 2: `TextField` and `TextareaField`**

Port SpeechHoppy's versions with the prop changes above. `FieldElementProps` comes from `@formisch/react`.

- [ ] **Step 3: Showcase**

Replace the hand-built atom examples with "Fields" using `TextField`/`TextareaField` and static props (pass `name`, a no-op `onChange`, `onBlur`, `onFocus`, and `ref={() => {}}` to satisfy `FieldElementProps`, or use a real form in Task 8). Show: Name; Email invalid with "Enter an email like name@yourbusiness.com."; Phone optional (`type="tel"`); Message with hint "What does your business do, and what should the new site help with?" and error "Tell us about your project.". Keep the atom examples only if they show something the fields don't.

- [ ] **Step 4: Verify**

Run: `pnpm typecheck && pnpm lint`. Compare with `Site-contact-invalid`: label, error, control, hint order, 8px gaps.

- [ ] **Step 5: Commit**

```bash
git add src/components/_molecules/form src/app/foundations/FormShowcase.tsx
git commit -m "feat: add form field, text field and textarea field molecules"
```

---

### Task 5: `RadioChipField` molecule

**Files:**

- Create: `src/components/_molecules/form/RadioChipField/{RadioChipField.tsx,RadioChipField.variants.ts,index.ts}`
- Modify: `src/app/foundations/FormShowcase.tsx`

**Interfaces:**

- Consumes: `RadioChipGroup`, `FieldError`, `FieldHint`, `labelVariants`, `TFieldErrors`.
- Produces: `IRadioChipFieldProps { value: string | undefined; onValueChange: (value: string) => void; errors: TFieldErrors; label: string; hint?: string; items: IRadioChipFieldItem[] }`, `IRadioChipFieldItem { value: string; label: string }`.

- [ ] **Step 1: Component**

Base UI `Fieldset.Root` (in `Field.Root invalid={…}` if Base UI needs it for `Field.Error`/`Field.Description`; check the 1.8 docs) with `Fieldset.Legend` styled with `labelVariants().root`. Then `FieldError`, `RadioChipGroup` (`value={value ?? ''}`) with items rendered via `ListRenderer` (`getId` on `item.value`), and `FieldHint`. Root `flex min-w-0 flex-col gap-2`. Port the shape of `SpeechHoppy/.../ToggleGroupField`.

- [ ] **Step 2: Showcase**

Add "What do you need?" with the four items, hint "Choose one. Not sure yet is fine." and an invalid copy with "Choose what you need.".

- [ ] **Step 3: Verify**

Run: `pnpm typecheck && pnpm lint`. In the accessibility tree, the radio group is named "What do you need?" and its description includes the hint and, when invalid, the error.

- [ ] **Step 4: Commit**

```bash
git add src/components/_molecules/form/RadioChipField src/app/foundations/FormShowcase.tsx
git commit -m "feat: add radio chip field molecule"
```

---

### Task 6: `FormErrorSummary` and `FormAlert` molecules

**Files:**

- Create: `src/components/_molecules/form/FormAlert/{FormAlert.tsx,FormAlert.variants.ts,index.ts}`, `src/components/_molecules/form/FormErrorSummary/{FormErrorSummary.tsx,FormErrorSummary.variants.ts,index.ts}`, `FormErrorSummary/components/{List,Item}/` (as SpeechHoppy)
- Modify: `src/app/foundations/FormShowcase.tsx`

**Interfaces:**

- Consumes: `Heading` (`@atoms/Heading`, `size="titleS"`), `TFormFieldPath`.
- Produces:
  - `IFormAlertProps { title: string; headingAs?: 'h2' | 'h3' }` + children (body). `role="alert"`.
  - `IFormErrorSummaryItem { path: TFormFieldPath; message: string }`
  - `IFormErrorSummaryProps { title: string; items: IFormErrorSummaryItem[]; onItemSelect: (path: TFormFieldPath) => void; headingAs?: 'h2' | 'h3' }`. `'use client'`, `role="alert"`, `tabIndex={-1}`.

- [ ] **Step 1: Shared box styles**

Both recipes: `root` `flex flex-col gap-2.5 rounded-retro-card border-retro px-6 py-5`, `primary` = `border-retro-ink bg-retro-error text-retro-ink`. `FormAlert` body `font-semibold`. Summary list `flex flex-col gap-1 pl-5 list-disc font-bold`; each item a `<button type="button">` styled as an underlined link (`underline`, `focus-visible:focus-ring-retro`). `headingAs` defaults to `h2`; the design's `h3` is the caller's choice.

- [ ] **Step 2: Components**

Port SpeechHoppy's `FormAlert` and `FormErrorSummary` (+ `List`, `Item`), dropping the icon and the computed "Check N answers" heading in favour of the `title` prop.

- [ ] **Step 3: Showcase**

Summary with title "Check 5 things before sending" and the five design messages, `onItemSelect` focusing `document.getElementById(String(path[0]))` (showcase-only). Alert with title "Your enquiry didn't send" and body "Your answers are still here. Check your connection, then press Send enquiry again.".

- [ ] **Step 4: Verify**

Run: `pnpm typecheck && pnpm lint`. Compare against `Site-contact-invalid` and `Site-contact-failed`. Clicking a summary item focuses that field.

- [ ] **Step 5: Commit**

```bash
git add src/components/_molecules/form/FormAlert src/components/_molecules/form/FormErrorSummary src/app/foundations/FormShowcase.tsx
git commit -m "feat: add form alert and error summary molecules"
```

---

### Task 7: `FormSubmitButton` molecule

**Files:**

- Create: `src/components/_molecules/form/FormSubmitButton/{FormSubmitButton.tsx,index.ts}`
- Modify: `src/app/foundations/FormShowcase.tsx`

**Interfaces:**

- Consumes: `Button` (`variant="accentInk"`), `Icon` (`arrow-right`).
- Produces: `IFormSubmitButtonProps { isSending: boolean; sendingLabel: string; size?: TButtonVariants['size'] }` + children (idle label).

- [ ] **Step 1: Component**

Port `SpeechHoppy/.../FormSubmitButton/FormSubmitButton.tsx`: `type="submit"`, `aria-disabled`/`aria-busy` when sending, `onClick` calls `event.preventDefault()` while sending. Idle: children then `<Icon name="arrow-right" />`; sending: `sendingLabel` only. No spinner.

- [ ] **Step 2: Showcase**

Idle "Send enquiry" and sending "Sending…" side by side.

- [ ] **Step 3: Verify**

Run: `pnpm typecheck && pnpm lint`. Review focus 4: in Task 8's demo form, a click while sending doesn't submit again. Here, the sending button shows the dashed `aria-disabled` look from `Button`.

- [ ] **Step 4: Commit**

```bash
git add src/components/_molecules/form/FormSubmitButton src/app/foundations/FormShowcase.tsx
git commit -m "feat: add form submit button molecule"
```

---

### Task 8: Live Formisch demo and final checks

**Files:**

- Modify: `src/app/foundations/FormShowcase.tsx`

**Interfaces:**

- Consumes: everything above, `useForm`, `Form`, `Field`, `focus`, `getDeepErrorEntries` from `@formisch/react`, `valibot`.

- [ ] **Step 1: Demo form**

At the top of the showcase, a working demo form. Valibot schema: `name` (required, "Enter your name."), `email` (required email, "Enter an email like name@yourbusiness.com."), `phone` optional, `website` optional url, `need` picklist of the four options ("Choose what you need."), `message` (required, "Tell us about your project."). Render every `*Field` inside Formisch `<Field>`. Show `FormErrorSummary` after a failed submit, built from `getDeepErrorEntries(form)` with `onItemSelect={path => focus(form, { path })}` (as SpeechHoppy's `useFormSubmission`). `onSubmit` waits 1.5s then shows `FormAlert` (simulated failure) so the sending and failed states can be checked. Show-off copy only; no real sending.

- [ ] **Step 2: Review focus checks**

- Invalid fields show orange; focusing one keeps orange with the outline (1)
- Chips work by keyboard as in Task 3, and required validation fires on submit (2)
- In 320px responsive mode, a long label, error and hint wrap, and chips wrap onto new rows with no overflow (3). Add one field with long copy to the static examples for this
- Clicking Send enquiry twice while sending runs `onSubmit` once (4)
- In the accessibility tree, each invalid input has `aria-invalid="true"` and its description includes the error and hint (5)

- [ ] **Step 3: Full checks**

Run: `pnpm typecheck && pnpm lint && pnpm test`
Expected: all pass (no new tests; `pnpm test` confirms nothing else broke).

- [ ] **Step 4: Commit**

```bash
git add src/app/foundations/FormShowcase.tsx
git commit -m "feat: add live form demo to foundations"
```
