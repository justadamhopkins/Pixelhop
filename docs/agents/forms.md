# Forms

Forms use Formisch with Valibot schemas. Load the `formisch` and `valibot` skills, and use the Formisch MCP server for its docs (framework `react`).

## Structure

- **Atoms** (`src/components/_atoms/form`): `Label`, `Input`, `Textarea`, `FieldHint`, `FieldError` and `RadioChipGroup` (with `RadioChipGroup.Item`). They wrap Base UI and know nothing about Formisch.
- **Molecules** (`src/components/_molecules/form`): `FormField` (label, error, control, hint), `TextField`, `TextareaField`, `RadioChipField`, `FormErrorSummary`, `FormAlert` and `FormSubmitButton`.
- All copy comes in as props or children. Atoms and molecules hold none.

## Composing a form

- A feature form renders each `*Field` inside a Formisch `<Field>`, spreads `field.props` and passes `input` and `errors`.
- `RadioChipField` takes `field.input` as `value` and `field.onChange` as `onValueChange`.
- `FormErrorSummary` takes `{ path, message }` items built from `getDeepErrorEntries(form)`. Its `onItemSelect` calls Formisch `focus(form, { path })`.
- `FormSubmitButton` takes `isSending`, `sendingLabel` and the idle label as children.
- Cloudflare Turnstile protects every form. The form's submission hook owns the widget through `@hooks/useTurnstile` and passes its token to the Server Action, the form renders `TurnstileWidget` (`@core/TurnstileWidget`), and `@services/submitFormEmail` checks the token through `@services/verifyTurnstileToken` before sending. Only production uses the real keys; every other environment uses Cloudflare's always-pass test keys.
- The forms themselves are feature-layer components and need `'use client'`.
