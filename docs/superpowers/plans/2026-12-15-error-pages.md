# Error pages implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** On-brand 404, page-crash and root-crash pages built from existing components.

**Architecture:** New `src/features/errors` folder: copy in `definitions/`, two hero components that compose `StatusHero` + `Reel`. Three thin route files in `src/app` render them. `global-error.tsx` also rebuilds the root document (html, body, fonts, CSS, header, footer).

**Tech Stack:** Next 16.4 App Router, React, TypeScript, Tailwind 4, `@lynstack/class-recipe`.

**Spec:** `docs/superpowers/specs/2026-12-15-error-pages-design.md`

## Global constraints

- Read `AGENTS.md`, `docs/agents/features.md` and `docs/agents/atomic-design.md` first.
- Error boundary prop is `retry: () => void` (Next 16.4), not `reset`. Boundaries are client components: no `metadata` export there.
- No `'use client'` under `src/features`. Only the route files `error.tsx` and `global-error.tsx` carry it.
- No new atoms/molecules/organisms. No `className` props. No comments beyond the why. Booleans `is`/`has`.
- Repo has no tests or stories by agreement: verification is `pnpm typecheck`, `pnpm lint`, `pnpm build` and a manual check in `pnpm dev`.
- No `Co-Authored-By` or AI attribution in commits or PR.
- Copy (exact):
  - 404: label `404`, title `Page not found.`, lede `The page may have moved, or the link has a typo.`, primary `Back to home` → `/`, secondary `See our work` → `/work`.
  - Crash: label `Oops`, title `Something broke on our end.`, lede `It's not you. Try again in a moment.`, retry label `Try again`, secondary `Back to home` → `/`, email `hello@pixelhop.example`.

## Review focus

- `global-error` must look identical to a normal page: same `<html>` classes (three font variables), `<body id="top">`, `SkipLink`, `PageWrapper`, `SiteHeader navigation={MAIN_NAVIGATION}`, `AppContainer`, `SiteFooter footer={FOOTER}`. Copy the structure from `src/app/layout.tsx`.
- Exactly one `h1` per page (from `StatusHero.Body`).
- Reels respect reduced motion (the `Reel` atom already does; don't override).
- "Try again" is a real `<button type="button">` calling `retry()`, not a link.
- Reference build: `src/app/foundations/page.tsx:1535-1618` already shows both heroes. Match it.

---

### Task 1: errors feature and 404 page

**Files:**

- Create: `src/features/errors/types.ts`
- Create: `src/features/errors/definitions/notFound.ts`
- Create: `src/features/errors/components/NotFoundHero/NotFoundHero.tsx`, `index.ts`
- Create: `src/app/not-found.tsx`

**Interfaces:**

- Produces:
  - `type TErrorPage = { label: string; title: string; lede: string; primaryAction: TAction; secondaryAction: TAction; email?: string }` (`TAction` from `@features/shared/components/Action`). For the crash page `primaryAction.href` is unused; keep the type flat anyway.
  - `NOT_FOUND: TErrorPage`
  - `NotFoundHero = ({ page }: INotFoundHero)`, `interface INotFoundHero { page: TErrorPage }`

- [ ] **Step 1:** Write `TErrorPage` and `NOT_FOUND` with the exact copy above.
- [ ] **Step 2:** Write `NotFoundHero`: `StatusHero variant="accentPink"`, `StatusHero.Reels label={page.label}` with three `Reel`s landing on `4` (default), logo mark (`variant="secondary"`, `<Logo layout="mark" label="" />`), `4` (`variant="accentBlue"`). Use the symbol runs from the foundations example (logo replaces the middle `0`). `StatusHero.Body title lede`, `StatusHero.Actions` with `Action` (primary, `icon="arrow-right"`) and `Action variant="secondary"`.
- [ ] **Step 3:** `src/app/not-found.tsx`: `export const metadata: Metadata = { title: 'Page not found | Pixelhop' }`; default export renders `<NotFoundHero page={NOT_FOUND} />`.
- [ ] **Step 4:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 5:** `pnpm next dev`, open `/does-not-exist`. Expected: header, pink hero with reels landing on 4 / bunny / 4, two buttons, footer; HTTP 404.
- [ ] **Step 6:** Commit `feat: add 404 page`.

### Task 2: crash hero, error.tsx, global-error.tsx

**Files:**

- Create: `src/features/errors/definitions/serverError.ts`
- Create: `src/features/errors/components/ServerErrorHero/ServerErrorHero.tsx`, `index.ts`
- Create: `src/app/error.tsx`, `src/app/global-error.tsx`

**Interfaces:**

- Consumes: `TErrorPage` from Task 1.
- Produces: `SERVER_ERROR: TErrorPage`; `ServerErrorHero = ({ page, onRetry }: IServerErrorHero)`, `interface IServerErrorHero { page: TErrorPage; onRetry: () => void }`.

- [ ] **Step 1:** Write `SERVER_ERROR` with the exact crash copy.
- [ ] **Step 2:** Write `ServerErrorHero`: `StatusHero variant="accentPink"`, `Reels label={page.label}` with four `Reel`s: logo (default), logo (`secondary`), `P` (`accentBlue`), `S` (`accentGreen`), single symbol each as in foundations. `Body title lede`; `Actions` with `<Button type="button" onClick={onRetry}>` + `Icon name="arrow-right" size="inherit"`, then `Action variant="secondary"` for home. Then `ContactLine`: `Email <TextLink as="a" href={`mailto:${email}`}>{email}</TextLink>`, rendered only when `page.email` is set.
- [ ] **Step 3:** `src/app/error.tsx`: `'use client'`; props `{ error: Error & { digest?: string }; retry: () => void }`; renders `<ServerErrorHero page={SERVER_ERROR} onRetry={() => retry()} />`. Unused `error` is fine to omit from destructuring if lint complains.
- [ ] **Step 4:** `src/app/global-error.tsx`: `'use client'`; same props; imports `@styles/index.css` and the three fonts; renders `<html lang="en" className={fonts}><body id="top">` with `<title>Something broke | Pixelhop</title>`, then the same shell as `layout.tsx` around `ServerErrorHero`. Leave out `Providers` (passthrough today).
- [ ] **Step 5:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 6:** Manual check, not committed: temporarily `throw new Error('test')` in `src/app/about/page.tsx`, open `/about`. Expected: crash hero inside the normal layout; "Try again" re-renders. Then throw in `src/app/layout.tsx` body and confirm `global-error` shows header, hero, footer with correct fonts (in dev, Next's overlay may appear first; dismiss it). Revert both throws; `git status` shows only the new files.
- [ ] **Step 7:** Commit `feat: add error and global error pages`.

### Task 3: final checks and PR

- [ ] **Step 1:** Run `pnpm typecheck && pnpm lint && pnpm build`. Expected: all pass; build lists `/_not-found`.
- [ ] **Step 2:** Push the branch `justadamhopkins/Error-pages` and open a PR against `main` using the repo PR template (`.github/` template if present). Title `feat: add 404 and error pages`. Body: what was added, how it was checked. No AI attribution.
