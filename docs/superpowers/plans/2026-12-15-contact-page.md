# Contact page implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `/contact` page, UI complete in all four form states (empty, invalid, failed, sent), built from the retro design system.

**Architecture:** Module system like `/about`: `CONTACT_PAGE` = blue `OutlineHero` module + new `CONTACT_FORM` module. The module (server) renders a `'use client'` `ContactForm` in `src/features/contact/`, driven by a trimmed port of SpeechHoppy's `useFormSubmission`. `onSend` is a stub `'use server'` function that resolves success. It has no backend.

**Tech Stack:** Next.js 16, TypeScript, Tailwind 4, Formisch (`@formisch/react`), Valibot, `@lynstack/class-recipe`.

**Spec:** `docs/superpowers/specs/2026-12-15-contact-page-design.md`

**Design reference:** artifact `dabb42b3-c143-45ca-bd50-aedd3b228df3`, artboards Site-contact, -invalid, -failed, -sent, -phone. It is read-only: never publish to it.

## Global constraints

- No tests or Storybook (project rule). Verification for each task is `pnpm typecheck` + `pnpm lint`, plus a visual check in `pnpm next dev`. Run `pnpm test` at the end.
- Never accept a `className` prop. `variant` is colour only. Recipe exports end in `Variants`. `<Name>.variants.ts` exports `T<Name>Variants`.
- Feature props are `I<Name>`. Data types are `T`-prefixed. Booleans are prefixed `is`/`has`. No extraneous comments.
- Use sentence case copy. Never use em dashes (the `…` in "Sending…" is fine).
- Read `node_modules/next/dist/docs/` before writing Next code (page metadata, `'use server'`).
- Load the `formisch` and `valibot` skills before writing the form.
- Commits are conventional and carry no Co-Authored-By or AI attribution lines.
- The reference implementation for form wiring is `src/app/foundations/FormShowcase.tsx`. Reuse its schema messages, summary logic and focus logic.

## Review focus

1. Double submit while sending: the button must show "Sending…" and must not fire `onSend` twice (Formisch `isSubmitting`). Checked in Task 3's visual check.
2. Failed then retry: the answers stay, the alert shows, and a successful resend reaches the sent state. To check it, temporarily flip the stub to throw (Task 4).
3. Error summary item click: it moves focus to the field, including the `need` radio group. FormShowcase line ~292 has the radio fallback (`document.getElementById`).
4. Phone width (<640px): one column, no tilt, and the frame padding doesn't overflow. Checked in Task 4's visual check.
5. Empty optional website: `''` passes validation; a non-URL fails with the URL message.

---

### Task 1: Design-system and type groundwork

**Files:**

- Modify: `src/components/_atoms/Card/Card.variants.ts`
- Modify: `src/types/form.ts`
- Modify: `src/app/foundations/` card showcase (wherever Card variants are shown; add one tilted example)

**Interfaces:**

- Produces: a `cardVariants` axis `rotate: { none: '', tilt: 'sm:-rotate-[0.3deg]' }`, default `none`, available as `<Card rotate="tilt">`.
- Produces: `export type TFormActionResult = { success: true } | { success: false; message?: string; fieldErrors?: Partial<Record<string, string>> };` in `@typings/form`.

- [ ] **Step 1:** Add the `rotate` axis to `cardVariants` (do not touch `hover`). Check `Card.tsx`: if it destructures variant props explicitly, pass `rotate` through.
- [ ] **Step 2:** Add `TFormActionResult` to `src/types/form.ts`.
- [ ] **Step 3:** Add a tilted Card example to /foundations.
- [ ] **Step 4:** Run `pnpm typecheck && pnpm lint`. Expected: clean.
- [ ] **Step 5:** Commit `feat: add card rotate tilt and form action result type`.

### Task 2: Outline hero accent and email

**Files:**

- Modify: `src/features/marketing/modules/OutlineHeroModule/OutlineHeroModule.tsx`

**Interfaces:**

- Consumes: `TModuleBase.appearance?.accent` (`'yellow'|'pink'|'blue'`).
- Produces: `TOutlineHeroModuleData` gains `email?: string`. Accent mapping: `blue` → `accentBlue`, `pink` → `accentPink`, anything else or unset → `accentGreen` (the current default, so /about is unchanged).

- [ ] **Step 1:** Add a `transformAccent(accent?: TAccent)` above the component that returns the OutlineHero variant. Map `yellow` to `accentGreen` only if SectionLayout has no yellow (it doesn't: primary/onPrimary/accentBlue/accentPink/accentGreen/onInk).
- [ ] **Step 2:** When `email` is set, render a `mailto:` link as OutlineHero `children` (the `extra` slot). Reuse an existing DS link atom with an underline style if one exists (check `ContactLine` and the `TextLink`/`Link` atoms). Otherwise use a plain `<a>` with existing utility classes. Match the design: underlined, next to the lede.
- [ ] **Step 3:** Run `pnpm typecheck && pnpm lint`. Then load /about and check it is unchanged (green, no email).
- [ ] **Step 4:** Commit `feat: support accent and email on outline hero module`.

### Task 3: ContactForm and submission hook

**Files:**

- Create: `src/features/contact/components/ContactForm/ContactForm.tsx`, `index.ts`
- Create: `src/features/contact/components/ContactForm/useEnquirySubmission.ts`

**Interfaces:**

- Consumes: `TFormActionResult` (Task 1), `Card rotate="tilt"` (Task 1).
- Produces: `export interface IContactForm { onSend: (values: TEnquiryValues) => Promise<TFormActionResult>; }` and `export const ContactForm = ({ onSend }: IContactForm)`. `TEnquiryValues = v.InferOutput<typeof ENQUIRY_SCHEMA>`. Export `ContactForm`, `IContactForm` and `TEnquiryValues` from `index.ts`.
- Hook: `useEnquirySubmission(form, onSend)` returns `{ handleSubmit, isSending, isSendFailed, isSent, isSummaryShown, summaryItems, focusField }`.

- [ ] **Step 1: Hook.** Port SpeechHoppy's `/Users/adamhopkins/Documents/1.Repos/1.personal/SpeechHoppy/src/hooks/useFormSubmission/useFormSubmission.ts`, dropping Turnstile and status reporting. Behaviour:
  - `handleSubmit(values)` calls `makeAsyncSafe(onSend)` from `@utils/primitives/promise`.
  - If it throws, or the result has `success: false`, call `setErrors(form, { errors: [message ?? DEFAULT] })` (form-level).
  - On `fieldErrors`, call `setErrors` per path, then focus the first one.
  - On success, `setIsSent(true)`.
  - `isSending = form.isSubmitting`. `isSendFailed = !isNull(form.errors)`.
  - `summaryItems` and `isSummaryShown` are built exactly as in FormShowcase lines 72-76.
  - `focusField(path)` = Formisch `focus` with the radio fallback from FormShowcase.
- [ ] **Step 2: Schema.** `ENQUIRY_SCHEMA` is a copy of FormShowcase `DEMO_SCHEMA` (same messages) plus `business: v.pipe(v.string(), v.nonEmpty('Enter your business name.'))`. Field order: name, email, phone (optional), business, website (optional), need, message. Need items: `new-site` "New site", `replace` "Replace my site", `rebrand` "Rebrand", `not-sure` "Not sure yet".
- [ ] **Step 3: Markup.** Copy is held as constants in the file.
  - Frame `Card variant="accentYellow"` > sheet `Card variant="primary" rotate="tilt"`. Use the Card `size` that best matches the design (frame radius 28 + padding, sheet radius 18).
  - Sheet header: h2 "Project details" and note "All fields required unless marked optional".
  - `FormErrorSummary` (headingAs h3, title `Check ${n} things before sending`; use "thing" when n is 1) above the grid when `isSummaryShown`. Focus its root when it appears, and `onItemSelect` = `focusField`.
  - `FormAlert` (h3) "Your enquiry didn't send" with body "Your answers are still here. Check your connection, then press Send enquiry again." when `isSendFailed`.
  - Grid: 1 column, `sm:grid-cols-2`. Website, need and message use `sm:col-span-2`. Use the existing space utilities for the 32px gap.
  - Need: `RadioChipField` with hint "Choose one. Not sure yet is fine.". Message: `TextareaField` with hint "What does your business do, and what should the new site help with?".
  - Submit row: `FormSubmitButton isSending sendingLabel="Sending…"` "Send enquiry", plus the note "We only use your details to reply to you.".
  - Add an sr-only `role="status"` "Sending your message" while sending (SpeechHoppy pattern).
- [ ] **Step 4: Sent state.** When `isSent`, render `Confirmation` in place of the form:
  - Title "Thanks. We've got it.". Lede "We'll reply by email within [reply time]. Here's what happens next.".
  - `Confirmation.Steps` holds 4 `NextStep as="li"`: Chat "We have a chat about your business and what you need." (marked next), Design "We design your site and shape it with you.", Build "We build it. You see it as it goes.", Launch "Your new site goes live.". Copy the `NextStep` prop usage from the /foundations showcase.
  - `Confirmation.Actions`: "See our latest project" → `/work` (yellow, arrow icon) and "See how we work" → `/services`. Use the same Button/Action usage the foundations Confirmation demo uses.
  - Focus the Confirmation root when it mounts.
- [ ] **Step 5:** Run `pnpm typecheck && pnpm lint`. Expected: clean.
- [ ] **Step 6:** Commit `feat: add contact form`.

### Task 4: Module, page definition, route

**Files:**

- Create: `src/features/contact/modules/ContactFormModule/ContactFormModule.tsx`, `index.ts`
- Create: `src/features/contact/actions/sendEnquiry.ts`
- Modify: `src/features/page/constants.ts`, `src/features/page/types.ts`, `src/features/page/ModuleRenderer/ModuleRenderer.tsx`
- Create: `src/features/page/definitions/contact/index.ts`, `modules/hero.ts`, `modules/contact-form.ts`
- Create: `src/components/_templates/ContactTemplate/ContactTemplate.tsx`, `index.ts`
- Create: `src/app/contact/page.tsx`

**Interfaces:**

- Consumes: `ContactForm`, `IContactForm` (Task 3). `email` and accent support on the hero (Task 2).
- Produces: `MODULE_TYPE.CONTACT_FORM = 'CONTACT_FORM'`, `TContactFormModuleData = TModuleBase & { type: typeof MODULE_TYPE.CONTACT_FORM }`, `CONTACT_PAGE: TPageDefinition`.

- [ ] **Step 1: Stub.** `sendEnquiry.ts` has `'use server'` and exports `sendEnquiry = async (_values: TEnquiryValues): Promise<TFormActionResult>`. It waits about 1s and returns `{ success: true }`. A server component can't pass a plain function prop to a client component, so it must be a server function. It does no real work.
- [ ] **Step 2: Module.** `ContactFormModule({ anchorId })` renders `SectionLayout` (variant `primary`; size per the design) > `Container` (match the other modules) > `<ContactForm onSend={sendEnquiry} />`.
- [ ] **Step 3: Registration.** Add `CONTACT_FORM` to `MODULE_TYPE`, `TContactFormModuleData` to the `TModule` union, and the `ModuleRenderer` case.
- [ ] **Step 4: Definitions.**
  - `modules/hero.ts`: `createOutlineHeroModule()` with `_key: 'hero'`, `title: 'Contact us'`, `appearance: { accent: 'blue' }`, `intro: "Tell us about your business and what you need. You'll talk directly with whoever builds your site. We reply within [reply time]."` and `email: 'hello@pixelhop.example'`.
  - `modules/contact-form.ts`: `createContactFormModule()` with `_key: 'contact-form'`.
  - `index.ts`: `CONTACT_PAGE`.
- [ ] **Step 5: Template + route.**
  - `ContactTemplate` is a copy of `AboutTemplate`'s shape (`IContactTemplateProps`).
  - `src/app/contact/page.tsx` exports `metadata` (title "Contact | Pixelhop", description "Tell us about your business and what you need.") and renders `<ContactTemplate pageData={CONTACT_PAGE} />`.
- [ ] **Step 6: Visual check.** In `pnpm next dev`, open `/contact` and compare against the artboards:
  - Empty state.
  - Submit empty → invalid state (summary focused, count correct, items focus fields).
  - Fill valid → "Sending…" → sent state (confirmation focused).
  - Temporarily make the stub return `{ success: false }` → failed state with answers kept. Revert it.
  - Phone width under 640px.
- [ ] **Step 7:** Run `pnpm typecheck && pnpm lint && pnpm test`. Expected: all pass.
- [ ] **Step 8:** Commit `feat: add contact page`.
