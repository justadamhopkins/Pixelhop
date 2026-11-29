# Site footer implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A finished site footer on every route (logo, tagline, a "Pages" nav, copyright and "Back to top"), matching the Home design.

**Architecture:** `SiteFooter` is a server-rendered layout-level feature in `src/features/navigation/components/SiteFooter`. It takes `footer: TFooter` and composes its own compound parts (`SiteFooter.Top`, `.Brand`, `.Links`, `.Bottom`), which are layout-only slots in `SiteFooter/components/`. It fills them with the `SiteLogo`, `TextLink` and `Container` atoms and the `LinkGroup` molecule. There is no organism. The root layout renders it after `AppContainer`.

**Tech Stack:** Next.js 16, React 19, Tailwind 4, `next/link`.

**Spec:** `docs/superpowers/specs/2026-11-29-site-footer-design.md`. It holds the design read-out (borders, gaps, padding). Read it alongside this plan.

## Global Constraints

- Branch `feat/site-footer`, cut from `feat/site-header`. Conventional commits, `git add` named files only. Trailer: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- No new dependencies. No `'use client'` anywhere in the footer.
- Read `docs/agents/atomic-design.md`, `class-recipe.md` and `features.md` first. No `className` prop on any part (`TWithoutClassName<…>` from `@typings/utils`). Type children with React's prop types, never `children: ReactNode`.
- Classes that never vary go inline in `className`. The footer and its parts have no `.variants.ts`.
- Feature props are `I<Name>` (`ISiteFooter`). Feature data types are `T`-prefixed `type`s (`TFooter`, `TFooterNavigation`), never derived from component props. Map data to molecule props in a `transform<Thing>` function above the component.
- No email address or `mailto:` anywhere. No social links. No Contact or Follow columns.
- No test files. Verify with `pnpm typecheck`, `pnpm lint`, `pnpm build` and the browser (`pnpm dev`, https://pixelhop.localhost).

## Review Focus

1. Phone width (390px): Brand and Links stack, nothing scrolls sideways, and the bottom row wraps cleanly. Checked in Task 2.
2. Short pages: the footer sits at the bottom of the viewport, not mid-screen. `PageWrapper` (`min-h-dvh flex-col`) and `AppContainer` (`flex-1`) should already handle this. Checked in Task 2 on `/foundations` and a 404 route.
3. "Back to top" from a deep scroll on a non-Home route goes to the top, and the `HeadRoom` header shows again. Checked in Task 2.
4. Landmarks: exactly one `contentinfo` (the `<footer>`, outside `<main>`) and the nav reads as "Footer navigation". The header's "Main" nav is unchanged. Checked in Task 2 with the accessibility tree.
5. No email leaks in from the design: `grep -rn "mailto\|@pixelhop" src` returns nothing. Checked in Task 2.

---

### Task 1: Footer feature, data and layout

**Files:**

- Modify: `src/features/navigation/types.ts`
- Create: `src/features/navigation/definitions/footer.ts`
- Create: `src/features/navigation/components/SiteFooter/{SiteFooter.tsx,index.ts}`
- Create: `src/features/navigation/components/SiteFooter/components/{Top,Brand,Links,Bottom}/{<Name>.tsx,index.ts}`
- Modify: `src/app/layout.tsx`
- Modify: `docs/agents/features.md` (Layout-level features)

**Interfaces:**

- Consumes: `TNavigationLink` (`navigation/types.ts`); `ILinkGroupItem` and `LinkGroup` (`@molecules/LinkGroup`, polymorphic, so `as="nav"` plus `aria-label` works); `SiteLogo` (`label`, `layout`); `TextLink` (polymorphic, defaults to `a`); `Container`.
- Produces: `TFooterNavigation`, `TFooter`, `FOOTER`, `SiteFooter`, `ISiteFooter`.

- [ ] **Step 1: Create the branch and commit the spec and plan**

```bash
git switch -c feat/site-footer
git add docs/superpowers/specs/2026-11-29-site-footer-design.md docs/superpowers/plans/2026-11-29-site-footer.md
git commit -m "docs: add site footer design and plan"
```

- [ ] **Step 2: Add the types to `src/features/navigation/types.ts`**

```ts
export type TFooterNavigation = {
  /** Accessible name of the nav landmark, e.g. "Footer" (read as "Footer navigation"). */
  label: string;
  /** Visible column heading, e.g. "Pages". */
  title: string;
  links: TNavigationLink[];
};

export type TFooter = {
  tagline: string;
  navigation: TFooterNavigation;
  /** Name after the year, e.g. "Pixelhop" → "© 2026 Pixelhop". */
  copyright: string;
  backToTop: string;
};
```

- [ ] **Step 3: Write `FOOTER: TFooter` in `definitions/footer.ts`** with this exact copy:

- tagline `'Web design and development for small businesses.'`
- navigation: label `'Footer'`, title `'Pages'`, links Work `/work`, Services `/services`, About `/about`, Contact `/contact`
- copyright `'Pixelhop'`, backToTop `'Back to top'`

- [ ] **Step 4: Write the four parts.** Each one is `({ children }: T<Part>Props) => <div className="…">{children}</div>`, with `type TSiteFooter<Part>Props = TWithoutClassName<Pick<ComponentPropsWithoutRef<'div'>, 'children'>>` (the `ProjectList.Footer` pattern). Each `index.ts` exports the component and its props type. Classes come from the spec's read-out:

| Part     | `className`                                                                                           |
| -------- | ----------------------------------------------------------------------------------------------------- |
| `Top`    | `flex flex-wrap items-start justify-between gap-x-space-2xl gap-y-space-l`                            |
| `Brand`  | `flex max-w-95 flex-[1_1_17.5rem] flex-col items-start gap-space-s`                                   |
| `Links`  | `flex` (holds the Pages column; columns can come back later)                                          |
| `Bottom` | `flex flex-wrap justify-between gap-space-xs border-t-3 border-ink pt-space-s type-small font-medium` |

- [ ] **Step 5: Write `SiteFooter` in `SiteFooter.tsx`**

- `export interface ISiteFooter { footer: TFooter }`.
- `const transformFooterLinks = (links: TNavigationLink[]): ILinkGroupItem[]` above the component maps `{ label, href }`.
- Render the composition in the spec's Structure section: `<footer className="border-t-4 border-ink bg-surface text-ink">`, then `<Container>`, then an inline `<div className="flex flex-col gap-space-xl pt-space-xl pb-space-m">` wrapping `SiteFooter.Top` and `SiteFooter.Bottom`.
- Brand: `<SiteLogo label="Pixelhop home" layout="full" />` and `<p className="type-body">{tagline}</p>`.
- Links: `<LinkGroup as="nav" aria-label={navigation.label} label={navigation.title} items={transformFooterLinks(navigation.links)} />`.
- Bottom: `<span>{`© ${new Date().getFullYear()} ${copyright}`}</span>` and `<TextLink href="#top">{backToTop}</TextLink>` (a plain `a`, not `next/link`).
- Attach the statics after the component: `SiteFooter.Top = Top; SiteFooter.Brand = Brand; SiteFooter.Links = Links; SiteFooter.Bottom = Bottom;`. `index.ts` exports `SiteFooter` and `ISiteFooter`.

- [ ] **Step 6: Render it in `src/app/layout.tsx`.** Add `<SiteFooter footer={FOOTER} />` directly after `<AppContainer>{children}</AppContainer>` inside `PageWrapper`, importing from `@features/navigation/components/SiteFooter` and `@features/navigation/definitions/footer`.

- [ ] **Step 7: Update `docs/agents/features.md` (Layout-level features).** Add after the site header sentence: "The site footer is the same: `SiteFooter` takes `TFooter` and composes its own compound parts (`Top`, `Brand`, `Links`, `Bottom`) from `SiteFooter/components/`, filled with atoms and molecules. There is no site footer organism (agreed 2026-11-29)."

- [ ] **Step 8: Check**

Run: `pnpm typecheck && pnpm lint`
Expected: both exit 0 with no errors.

- [ ] **Step 9: Commit**

```bash
git add src/features/navigation/types.ts src/features/navigation/definitions/footer.ts src/features/navigation/components/SiteFooter src/app/layout.tsx docs/agents/features.md
git commit -m "feat(features): add the site footer"
```

### Task 2: Verify in the build and the browser

**Files:**

- Modify only if a check fails: the Task 1 part or `SiteFooter.tsx` that owns the fault.

**Interfaces:**

- Consumes: everything Task 1 produced. Produces nothing new.

- [ ] **Step 1: Build**

Run: `pnpm build`
Expected: exit 0. No prerender error from `new Date()`.

- [ ] **Step 2: No email**

Run: `grep -rn "mailto\|@pixelhop" src`
Expected: no output.

- [ ] **Step 3: Desktop (1440px), https://pixelhop.localhost**

Expected: matches the spec's read-out. Paper background, 4px ink top border, logo and tagline left, "PAGES" column right with four underlined bold links, 3px rule, "© 2026 Pixelhop" left and "Back to top" right. Hovering a link gives the yellow background.

- [ ] **Step 4: Phone (390px)**

Expected: Brand above Links, no horizontal scroll, the bottom row fits or wraps without overlap (Review Focus 1).

- [ ] **Step 5: Short page and Back to top**

Expected: on `/foundations` and `/does-not-exist` the footer touches the bottom of the viewport or sits below the fold (Review Focus 2). Scroll to the bottom of Home and of `/foundations` and press "Back to top": the page lands at scroll 0 and the header is visible (Review Focus 3).

- [ ] **Step 6: Accessibility tree**

Expected: one `contentinfo`, a navigation named "Footer" holding a list of four links, and the logo link named "Pixelhop home". Tab order: logo, Work, Services, About, Contact, Back to top, each with a visible focus ring (Review Focus 4).

- [ ] **Step 7: Commit any fixes**

```bash
git add <the files changed>
git commit -m "fix(features): <what the browser check found>"
```

If nothing changed, skip this step and say so.
