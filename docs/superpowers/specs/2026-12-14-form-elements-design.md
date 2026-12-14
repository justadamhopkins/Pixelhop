# Form elements design

## Intent

Build the atoms and molecules for the form on the contact page design (canvas `dabb42b3-c143-45ca-bd50-aedd3b228df3`, artboards `Site-contact`, `Site-contact-invalid`, `Site-contact-failed`, `Site-contact-sent`). They must be generic, so any later form is pure composition. The contact form itself, its schema, sending, spam protection and the contact page are out of scope: they are built separately as part of the page build, on the feature layer.

Structure, libraries and agent tooling follow SpeechHoppy (`SpeechHoppy/src/components/_atoms/form`, `_molecules/form`, `docs/agents/forms.md`), adapted to Pixelhop's conventions.

## Goals

- Form atoms and molecules that match the design in every state shown: idle, focus, invalid, error summary, send failed.
- Powered by Base UI (`Field`, `Input`, `RadioGroup`, `Radio`) and Formisch + Valibot, set up like SpeechHoppy.
- `formisch` and `valibot` agent skills installed, and the Formisch MCP server hooked up.
- Every component shown on `/foundations`.

## Non-goals

- The contact form, its Valibot schema, server action, email sending, Turnstile, `useFormSubmission` hook. Page build.
- The sent state. The existing `Confirmation` organism covers it.
- Tests and Storybook stories (project rule: showcase on `/foundations` instead).
- Components the design doesn't show (select, checkbox, toggle group, spinner).

## Anti-goals

- Atoms that depend on Formisch. Only the `*Field` molecules and `FormErrorSummary` (for its path type) know about it.
- Hard-coded copy in atoms or molecules ("Send enquiry", "Check 5 things…", "We only use your details…"). All copy comes in as props or children.
- Restyling via `className`.

## Constraints

- Pixelhop conventions: `<Name>.variants.ts` exporting `<name>Variants` and `T<Name>Variants`; `variant` is colour only with a `primary` default; no colour in recipe `base`; no `className` prop (`TWithoutClassName`); size with padding, not height; booleans `is`/`has`; component folders with `index.ts`; compound parts under `components/` assigned by `Root.Part = Part`.
- Retro tokens already exist: `retro-surface` (cream #F2E3C6), `retro-ink`, `retro-primary` (yellow, focus fill), `retro-accent-pink` (checked chip), `retro-error` (orange #EB7A33), `border-retro`, `rounded-retro-pill`, `focus-ring-retro`, `type-retro-*`. Use these; radii: `rounded-retro-frame` (14px, inputs) and `rounded-retro-card` (18px, alert boxes).
- Import rule: atoms import no components. `FieldError` needs the `error` icon (design: ink circle with pink mark) and `FormSubmitButton` needs `arrow-right`. Add an agreed exception: form atoms may import `Icon`, recorded in `docs/agents/atomic-design.md` like the `Logo` → `Icon` one.
- `'use client'` only where Base UI parts need it (as in SpeechHoppy).

## Approaches

1. **Mirror SpeechHoppy (picked).** Atoms wrap Base UI `Field`/`Input`/`RadioGroup`/`Radio`; Base UI wires label, description and error to the control and exposes `data-invalid`/`data-focused` for styling. `*Field` molecules take Formisch `field.props`, `input`, `errors`. Proven, least wiring, atoms stay library-free.
2. Plain HTML elements with hand-wired `aria-describedby`/`aria-invalid`. Closer markup to the design but more custom a11y code and diverges from SpeechHoppy.
3. Formisch-aware atoms. Rejected: ties atoms to one form library, against the "generic" goal.

The user picked 1: "everything should be powered by base ui and formisch, follow speech hoppy setup".

## Setup

- Add `@formisch/react` and `valibot` (same versions as SpeechHoppy: `1.1.1`, `1.5.0`, unless newer is available and compatible).
- Install the `formisch` and `valibot` skills into `.agents/skills` and `.claude/skills` and record them in `skills-lock.json` (sources in SpeechHoppy's `skills-lock.json`: `open-circle/agent-skills`, `skills/formisch/SKILL.md`, `skills/valibot/SKILL.md`).
- Add the Formisch MCP to `.mcp.json`: `"formisch": { "type": "http", "url": "https://formisch.dev/mcp" }` (tools `search_docs`, `get_doc`, `list_docs`; use framework `react`; guides `react/guides/base-ui`, `react/guides/input-components`).
- New `docs/agents/forms.md` (structure, how a feature form composes these parts, skills + MCP pointer), linked from `AGENTS.md`.

## Components

Atoms in `src/components/_atoms/form/<Name>/`, molecules in `src/components/_molecules/form/<Name>/` (imports `@atoms/form/<Name>`, `@molecules/form/<Name>`).

### Atoms

| Atom                                                                  | Base UI                                       | Design                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --------------------------------------------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Label`                                                               | `Field.Label`                                 | 14px, 800 weight, uppercase, +0.02em tracking (`type-retro-label-s`). `isOptional` appends " (optional)" in 600 weight, no uppercase, no tracking.                                                                                                                                                                                                                                                                                                                        |
| `Input`                                                               | `Input`                                       | Full width, 3px ink border, 14px radius, cream bg, 17px/600 ink text, placeholder ink at 55%. Height 56px via padding. Focus-visible: 3px ink outline offset 3px, yellow bg. Invalid (`data-invalid`): orange bg. Invalid wins over focus: an invalid focused field stays orange with the focus outline (the design's `.f-bad .f-in` rule comes after `:focus-visible` at equal specificity). Builder's call from the design. `type` text/email/tel/url via native props. |
| `Textarea`                                                            | `Field.Control` rendering `<textarea>`        | Shares `Input`'s recipe through `composes` (or a `isMultiline` axis as SpeechHoppy does); 160px min height via `rows`, 14px/16px padding, line-height 1.5, vertical resize.                                                                                                                                                                                                                                                                                               |
| `FieldHint`                                                           | `Field.Description`                           | 15px/600 (`type-retro-small`). New vs SpeechHoppy.                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `FieldError`                                                          | `Field.Error`                                 | 15px/800, `error` icon 20px before text, 8px gap. Shows the first message of `errors: TNonEmptyArray<string> \| null`.                                                                                                                                                                                                                                                                                                                                                    |
| `RadioChipGroup` (compound: `RadioChipGroup` + `RadioChipGroup.Item`) | `RadioGroup` + `Radio.Root`/`Radio.Indicator` | Chips wrap with 10px gap. Each chip: label wrapping the radio, 3px ink border, pill radius, 48px tall via padding, 18px horizontal padding, 10px gap, 14px/800 uppercase. 18px radio dot in ink. Checked: pink bg. Controlled `value`/`onValueChange` like SpeechHoppy's `ToggleGroup`.                                                                                                                                                                                   |

### Molecules

| Molecule           | Composes                                                                                                         | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------ | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `FormField`        | `Field.Root` + `Label` + `FieldError` + children + optional `FieldHint`                                          | Order matches the design: label, error, control, hint. 8px gap. `invalid` from `errors`. Props: `label`, `isOptional`, `hint?`, `errors`.                                                                                                                                                                                                                                                                                                                                                                                                              |
| `TextField`        | `FormField` + `Input`                                                                                            | Takes Formisch `FieldElementProps` + `input`, `errors`, `label`, `isOptional`, `hint?`, `type`, `autoComplete`, `placeholder`. `required` set from `!isOptional`.                                                                                                                                                                                                                                                                                                                                                                                      |
| `TextareaField`    | `FormField` + `Textarea`                                                                                         | Same shape as `TextField`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `RadioChipField`   | `Fieldset.Root` + `Fieldset.Legend` (styled as `Label`) + `FieldError` + `RadioChipGroup` + optional `FieldHint` | Legend, error, chips, hint; 8px gaps. Controlled like SpeechHoppy's `ToggleGroupField`: `value`, `onValueChange`, `errors`, `label`, `hint?`, `items: { value, label }[]` rendered via `ListRenderer`. The caller passes Formisch's `field.input` and `field.onChange`. My call: same shape as SpeechHoppy, and the molecule stays free of the Formisch store.                                                                                                                                                                                         |
| `FormErrorSummary` | `Heading`                                                                                                        | Orange box, 3px ink border, 18px radius, 20px/24px padding, 10px gap. `title` prop (title-s), list of buttons, one per error, 700 weight, that call `onItemSelect(path)`. Items are `{ path: TFormFieldPath; message: string }`, where `TFormFieldPath` is Formisch's `RequiredPath`, exported from `src/types/form.ts` (`@typings/form`). The caller focuses the field with Formisch `focus`, as SpeechHoppy's `useFormSubmission` does. My call: matches SpeechHoppy so the page build can port its hook unchanged. `role="alert"`, `tabIndex={-1}`. |
| `FormAlert`        | `Heading`                                                                                                        | Same box as the summary. `title` + `children` body (600 weight). `role="alert"`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `FormSubmitButton` | `Button` (`accentInk`) + `Icon` `arrow-right`                                                                    | `type="submit"`, children as label. `isSending`: `aria-disabled`, `aria-busy`, ignores clicks, label swaps to `sendingLabel` prop, arrow hidden.                                                                                                                                                                                                                                                                                                                                                                                                       |

Things that stay on the feature layer: the cream sheet, yellow field frame, grid, "Project details" heading, "All fields required unless marked optional", the send row with "We only use your details to reply to you."

## Showcase

`src/app/foundations/FormShowcase.tsx` (`'use client'`), rendered from `/foundations`: a demo Formisch form with a small Valibot schema using every field, plus static examples of each state (focus, invalid, error summary, send failed, sending).

## Left to the builder

- Exact Base UI and Formisch APIs (check the Formisch MCP and Base UI docs for the installed versions).
- Whether `Textarea` shares `Input` via `composes` or an `isMultiline` axis.
