# Contact page design

## Intent

Build `/contact` end to end from the retro design system so it matches the design canvas (`Site-contact`, `Site-contact-invalid`, `Site-contact-failed`, `Site-contact-sent`, `Site-contact-phone`). UI only: no server action in this build.

## Goals

- Blue outline hero ("Contact us", bunny mark on the O), lede and email link.
- Project details form in a yellow frame holding a paper sheet: name, email, phone (optional), business name, current website (optional), what do you need (radio chips), message.
- All four states: empty, invalid (error summary plus field errors), failed (alert, answers kept), sent (confirmation with next steps and two actions).
- Form lives in the feature layer, not the design system: no reuse, pure business logic.
- Follows SpeechHoppy's `EnquiryForm` pattern where it fits: `onSend` prop, a submission hook that owns summary items, focus, sent and failed state.

## Non-goals

- Server action, email sending, spam protection (Turnstile), analytics status events.
- New design system components beyond the one Card variant below.

## Approaches

- **A (picked):** module system. `CONTACT_PAGE` = `OutlineHero` module (blue) + new `ContactFormModule`, which renders a `'use client'` `ContactForm`. Matches every other page. Trade-off: the sent state keeps the hero lede and email, where the design hides them.
- B: A plus shared client state so the sent state hides the hero lede. Exact match, but a client provider across two modules for one detail.
- C: one-off client page outside the module system. Fastest, breaks the page pattern.

## Design

### Page

- `src/app/contact/page.tsx` with metadata, renders `ContactTemplate pageData={CONTACT_PAGE}` (same shape as `AboutTemplate`).
- `src/features/page/definitions/contact/` with `modules/hero.ts` and `modules/contact-form.ts`.

### Hero

- Reuse `OutlineHeroModule`. Add optional `appearance.accent` support (`blue` → `accentBlue`, default stays `accentGreen`) and an optional `email` field rendered as a `mailto:` link in the hero's `children` slot.
- Copy: title "Contact us", intro "Tell us about your business and what you need. You'll talk directly with whoever builds your site. We reply within [reply time].", email `hello@pixelhop.example`. Placeholders kept as in the design until real values exist.

### Form module

- `src/features/contact/modules/ContactFormModule/` - server module: `SectionLayout` wrapping the frame, renders `ContactForm` with a stub `onSend`.
- Stub `onSend` lives with the page wiring, resolves `{ success: true }` after a short delay. A real server action replaces it later.

### ContactForm (`src/features/contact/components/ContactForm/`)

- `'use client'`. Formisch `useForm` + Valibot schema (same rules and messages as `FormShowcase`, plus `business` required: "Enter your business name.").
- Frame: `Card variant="accentYellow"` holding `Card variant="primary"` as the sheet. Sheet heading "Project details" (h2) and note "All fields required unless marked optional".
- Grid: 2 columns from `sm`, 1 on phone. Website, need and message span both columns.
- Need options: New site, Replace my site, Rebrand, Not sure yet. Hint "Choose one. Not sure yet is fine."
- Message hint: "What does your business do, and what should the new site help with?"
- Invalid: `FormErrorSummary` titled "Check N things before sending" (h3), above the grid, focused when it appears; items focus their field.
- Failed: `FormAlert` "Your enquiry didn't send" (h3), "Your answers are still here. Check your connection, then press Send enquiry again."
- Submit row: `FormSubmitButton` "Send enquiry" / "Sending…", note "We only use your details to reply to you."
- Sent: form replaced by `Confirmation` (title "Thanks. We've got it.", lede "We'll reply by email within [reply time]. Here's what happens next.") with 4 `NextStep`s (Chat, Design, Build, Launch; first marked next) and actions "See our latest project" → `/work`, "See how we work" → `/services`. Confirmation is focused when shown.
- Submission hook: a trimmed port of SpeechHoppy's `useFormSubmission` (no Turnstile, no status reporting), colocated in the feature folder since nothing else uses it yet.
- `TFormActionResult` type added to `@typings/form`.

### Design system change

- `Card` gains a tilt option for the sheet's static -0.3deg rotation, off below `sm` as in the design.

## Constraints

- Project rules: no `className` props, `I<Name>` feature props, `transform<Thing>` for mapping, one h1 per page, serialisable page definitions.
- `'use client'` under `src/features` is an exception today (navigation only); forms are the documented second case (`docs/agents/forms.md`).
- Checks: `pnpm typecheck`, `pnpm lint`, `pnpm test`.

## Left to the builder (my calls, flag if wrong)

- Form and confirmation copy live as constants in `ContactForm`, not page data.
- Exact name and values of the Card tilt variant.
- Stub delay length.
