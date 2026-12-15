# Error pages design

## Intent

Replace Next's default error screens with on-brand pages before launch. Three routes: `not-found.tsx` (404), `error.tsx` (page crash, keeps the layout) and `global-error.tsx` (root layout crash). Pattern from SpeechHoppy (`src/app/global-error.tsx`, `error.tsx`, `not-found.tsx`). Look from the retro-site canvas boards "404 desktop/phone" and "Error desktop/phone".

## Goals

- 404: pink `StatusHero`, three reels landing on 4 / logo mark / 4, title "Page not found.", lede "The page may have moved, or the link has a typo.", actions "Back to home" (`/`, primary) and "See our work" (`/work`, secondary).
- Crash (`error.tsx` and `global-error.tsx`): pink `StatusHero`, four reels landing on logo / logo / P / S (label "Oops"), title "Something broke on our end.", lede "It's not you. Try again in a moment.", "Try again" button calling `retry()`, "Back to home" link, and a `ContactLine` with the placeholder `hello@pixelhop.example`.
- `global-error.tsx` renders its own `<html lang="en">`/`<body>`, fonts, `@styles/index.css`, `SiteHeader` and `SiteFooter`, matching `src/app/layout.tsx`, and a React `<title>`.

## Non-goals

- No error reporting (no PostHog in this repo).
- No new atoms, molecules or organisms.
- No page module, template or `ModuleRenderer` changes.

## Constraints

- Next 16.4: error boundaries get `retry` (not `reset`). They're client components, so no `metadata` export in `error.tsx`/`global-error.tsx`.
- No `'use client'` under `src/features`. The heroes become client code through the route that imports them.
- Features conventions: copy in definitions, `I<Name>` props, server-safe components.
- Checks: `pnpm typecheck`, `pnpm lint`, `pnpm test`.

## Approaches

1. **`errors` feature folder (picked).** Definitions hold the copy, components build `StatusHero`. Routes stay thin, and `error.tsx` and `global-error.tsx` share one crash hero. Matches SpeechHoppy and the layout-level features rule.
2. Page module system: ruled out. `retry` is a function, and definitions must be serialisable.
3. Inline in each route: ruled out. It duplicates the crash UI and puts copy in `src/app`.

## Design

```text
src/features/errors/
  types.ts                         TErrorPage { label, title, lede, primaryAction, secondaryAction?, email? }
  definitions/notFound.ts          NOT_FOUND
  definitions/serverError.ts       SERVER_ERROR
  components/NotFoundHero/         StatusHero + 404 reels + link buttons
  components/ServerErrorHero/      StatusHero + Oops reels + retry button + home link + ContactLine; prop onRetry
src/app/not-found.tsx              metadata title "Page not found | Pixelhop"; renders NotFoundHero
src/app/error.tsx                  'use client'; ServerErrorHero onRetry={retry}
src/app/global-error.tsx           'use client'; html/body/fonts/css + SkipLink, PageWrapper, SiteHeader, AppContainer, SiteFooter around ServerErrorHero; <title>Something broke | Pixelhop</title>
```

## Left to the builder (my calls)

- Reel symbols and colours live in the hero components, not the definitions. They're presentation, and definitions hold colour-free data.
- Exact `TErrorPage` field names. Action type reuses the existing shared `Action` shape if it fits.
- Whether `global-error` needs `Providers`. Include it only if header/footer depend on it (currently a passthrough).
- Verify by running `pnpm dev`, hitting a bad URL, and throwing a test error temporarily (not committed).
