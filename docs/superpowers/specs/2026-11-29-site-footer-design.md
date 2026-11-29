# Site footer

Date: 2026-11-29
Design: [Home desktop](https://claude.ai/artifact/U1aHvG5GJgDdsit8VDUwtN#artboard-Home) (the `footer` at the end; mobile padding from `footPad` in its script)
Prior art: Speech Hoppy `src/features/navigation/modules/SiteFooterModule/SiteFooterModule.tsx`; this repo's `SiteHeader`

## Intent

The site needs a finished footer on every page, matching the design. It follows the Speech Hoppy module pattern: one feature component takes footer data and composes a compound. There is no footer organism (Adam, 2026-11-29). The compound parts live in the feature, and the feature fills them directly with atoms and molecules.

## Goals

- A footer on every route, rendered by the root layout after `AppContainer`.
- Brand area: full logo linking home, and the tagline.
- One link column: Pages (a `nav`). No Contact or Follow columns (Adam, 2026-11-29).
- Bottom row: "© {year} Pixelhop" and "Back to top".
- Works at phone width (390px) and desktop (1440px).

## Non-goals

- A CMS. The definition is local data shaped like a future query result.
- Social links. Dropped for now (Adam, 2026-11-29).
- An email address. None anywhere on the site (Adam, 2026-11-29).
- A newsletter signup, legal links or badges (Speech Hoppy has these; this design doesn't).

## Anti-goals

- A `SiteFooter` organism, or content hard-coded in a component.
- `'use client'` anywhere in the footer. It's fully server-rendered.
- Placeholder copy (`[Social link]`, `.example` email) shipped as if real, or any email address.

## Constraints

- `docs/agents/atomic-design.md`, `class-recipe.md`, `features.md` and the agent memory rules: `variant` is colour only, colours in `primary`, `<Name>.variants.ts` exports `T<Name>Variants`, no `className` prop, native children prop types, explicit props, `ListRenderer` items as components, `transform<Thing>` functions, `T`-prefixed data types, `I<Name>` feature props.
- No tests. Verify with `pnpm typecheck`, `pnpm lint`, `pnpm build` and the browser.

## Approaches

1. **Chosen (Adam, 2026-11-29).** Data in, compound inside. `SiteFooter` takes `footer: TFooter` like `SiteHeader` takes `navigation`. Its dot parts are layout-only slots in `SiteFooter/components/`, each owning one area's layout, borders and spacing. `SiteFooter.tsx` fills them with `SiteLogo`, `LinkGroup` and `TextLink`. `layout.tsx` renders `<SiteFooter footer={FOOTER} />`.
2. Caller composes: `layout.tsx` assembles the dot parts with content. Rejected: content composition would sit in the layout, and `features.md` puts it in the feature.
3. No compound: one component with all markup inline. Rejected: Adam wants the compound, and the three areas each carry enough layout to earn a part.

## Structure

```text
src/features/navigation/
  types.ts                       + TFooterNavigation, TFooter
  definitions/footer.ts          FOOTER: TFooter
  components/SiteFooter/
    index.ts
    SiteFooter.tsx               ISiteFooter { footer: TFooter }; statics Top, Brand, Bottom
    components/{Top,Brand,Bottom}/   each <Name>.tsx, index.ts
```

Composition:

```tsx
<footer className="border-t-4 border-ink bg-surface pt-space-xl pb-space-m text-ink">
  <Container>  {/* flex-col gap inside */}
    <SiteFooter.Top>
      <SiteFooter.Brand>
        <SiteLogo label="Pixelhop home" layout="full" />
        <p>{tagline}</p>
      </SiteFooter.Brand>
      <LinkGroup as="nav" aria-label={navigation.label} label={navigation.title} items={…} />
    </SiteFooter.Top>
    <SiteFooter.Bottom>
      <p><small>© {year} {copyright}</small></p>
      <TextLink href="#top">{backToTop}</TextLink>
    </SiteFooter.Bottom>
  </Container>
</footer>
```

## Data

```ts
type TFooterNavigation = {
  label: string; // "Footer": nav landmark name
  title: string; // "Pages": visible column heading
  links: TNavigationLink[];
};
type TFooter = {
  tagline: string;
  navigation: TFooterNavigation;
  copyright: string; // "Pixelhop"
  backToTop: string; // "Back to top"
};
```

- Pages: Work `/work`, Services `/services`, About `/about`, Contact `/contact`. Kept separate from `MAIN_NAVIGATION` because the lists differ (Contact is a link here, the action there).
- A `transformFooterLinks` (TNavigationLink[] → ILinkGroupItem[]) sits above the component, per the transform rule.

## Design read-out

- Footer: `bg-surface`, `border-t-4 border-ink`. Padding top 72px / bottom 32px on desktop, 48px / 24px on mobile. Horizontal padding comes from `Container`. Column gap 48px between Top and Bottom.
- Top: flex row, wraps, space-between, items at start, gap 40px row / 64px column.
- Brand: column, gap 18px, grows from 280px and stops at about 380px. Brand uses `grow basis-70 max-w-sm` (384px, within 4px of the design's 380px). Tagline is `type-body`.
- Pages: a single `LinkGroup` (`as="nav"`) sits directly in Top, at the end of the row. Column headings are `LinkGroup`'s `type-label` (capitals, wide tracking). Links are `TextLink`, which already has the 10px vertical padding, bold weight and thick underline.
- Bottom: `border-t-3 border-ink`, padding-top 16px, flex row, wraps, space-between, gap 12px, `type-small`. Copyright is medium weight. "Back to top" is a bold `TextLink`.
- Map px to the nearest spacing tokens (`gap-space-*`, `py-space-*`). Builder's call where a token is close enough.

## Calls I made (correct me)

- "Back to top" goes to `#top`, and `<body id="top">` in the root layout is its target, so it works on every route. A real target also moves the keyboard focus starting point, so the next Tab reaches the skip link (review, 2026-11-29). The design's `#hero-h` only exists on Home.
- It's a plain `TextLink` (`a`), not `next/link`, because it's an in-page fragment.
- The year comes from `new Date().getFullYear()` at render. `cacheComponents` is off, so Next 16 allows it. The layout is prerendered, so the year is fixed at build time and only changes on the next deploy.
- The footer and its parts have no `.variants.ts`. Their classes never vary, so they go inline in `className` (the inline-static-classes rule, like `SiteHeader`'s row and `ProjectList.Footer`).
- Work happens on a new `feat/site-footer` branch cut from `feat/site-header`, since the navigation feature folder and adapters exist there.
- The Links slot was dropped after an HTML review (2026-11-29). The Pages `LinkGroup` sits directly in `Top`, and the copyright is `<p><small>`.
- Update `docs/agents/features.md` (Layout-level features) to say the footer is a layout-level feature with feature-local compound parts and no organism.

## Left to the builder

- Exact token choices for spacing and the Brand flex base.
- Whether the Brand max width sits on the part or come from the Top grid.
- Short pages already push the footer down: `PageWrapper` is a `min-h-dvh` flex column and `AppContainer` is `flex-1`.
