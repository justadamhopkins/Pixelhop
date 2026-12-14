# Features

The feature layer sits between the generic organisms and the pages. Organisms hold no content. A feature module is where real content meets an organism, under a name that says where it is used (`HeroModule`, not `Hero`).

## Flow

```text
src/app/page.tsx
  → HomeTemplate pageData={HOME_PAGE}
    → ListRenderer over pageData.modules (key: _key)
      → ModuleRenderer (switch on module.type)
        → <Name>Module (server component)
          → organism + molecules
```

## Folder layout

```text
src/features/
  page/                          page machinery only
    constants.ts                 MODULE_TYPE, TModuleType
    types.ts                     TModuleBase, TModule, TPageDefinition
    ModuleRenderer/
    definitions/<page>/          index.ts (module order), modules/<module>.ts (factories)
  shared/components/             components used by more than one domain (Action, SectionHeader, HighlightTitle)
  <domain>/modules/<Name>Module/ <Name>Module.tsx (data type + component) and index.ts
```

Domains today: `marketing`, `services`, `work`. A module that renders a list owns its item component in `<Name>Module/components/<Item>/`.

## Rules

- Page definitions are serialisable data: strings, numbers, booleans, arrays and plain objects. No JSX, functions, component types or variant names (the optional `appearance` object is the one presentation field, and holds colour names, not variants), so a CMS can replace them later. Each factory (`create<Name>Module()`) imports only its module's data type and `MODULE_TYPE`, and omits optional keys instead of setting them to `undefined`.
- Modules own colour. Section `variant`, button, tile, step and tag variants are set in module code. Data may carry presentation only in the optional `appearance` object on `TModuleBase`, sparingly. Its values are theme colour names (`accent: 'blue'`), never variant keys; the module maps them to variants. Absent `appearance` means the module's default look.
- Every module is a server component. No `'use client'` under `src/features`, with two exceptions (see [Layout-level features](#layout-level-features)). Compound cards (`ProjectCard`, `ServiceCard`) keep their context in `<Name>Provider.tsx`, so modules can use their dot parts and pass `as={Link}`.
- Emphasised title words are a `title` string plus an optional `highlight` string, rendered by `HighlightTitle`. It takes an optional `variant` that the module sets, for example `secondary` (paper) on a pink hero.
- Optional content renders nothing when absent.
- Exactly one `h1` per page, from `Hero`, `TileHero`, `OutlineHero` or `StatusHero`. Other module headings are `h2`; card and step titles are `h3`.
- A module destructures its data and passes props to the organism by name. `ModuleRenderer` is the one place that spreads `{...module}`.
- Mapping data to organism props (lists of tiles, reasons, steps) goes in an `transform<Thing>` function above the component in the same file, typed from the data and organism types: `const transformReasons = (reasons: TReason[]): TReasonListItem[] => …`. The component body only renders.
- Feature component props are `I<Name>` with no `Props` suffix (`IProjectItem`, `ISectionHeader`, `IAction`). The `Props` suffix belongs to the atomic layer (`IButtonProps`).
- Module data types are the client boundary: the shape a future query layer will emit. Write them as `type`, prefixed `T`, and never derive them from component or organism props. Give each list item or nested object its own named type above the module data type (`TProject`, `TService`), named for what it is rather than suffixed `Item`, so the module type reads `projects: TProject[]`.
- Data shapes several modules share, such as `TImage`, live in `src/types/client.ts` (`@typings/client`), the types a query layer returns. Use them instead of a module-local copy.
- Link to real paths (`/work`, `/services`, `/contact`) even if the page isn't built yet.

## Layout-level features

Some features belong to the layout, not a page, such as the site header. They live in `<domain>/components/<Name>/` (`navigation/components/SiteHeader`) and the root layout renders them. `ModuleRenderer` doesn't. Their data lives in `<domain>/definitions/` and their types in `<domain>/types.ts`. They follow the same rules as modules (server components, `I<Name>` props, `transform<Thing>` functions). The site header composes `HeadRoom`, `Container` and the `NavPill` molecule directly; there is no site header organism (agreed 2026-11-28). `TNavigation` carries the pill `action` (Contact) and the `menuAction` (Start your project) for the menu foot. The site footer is the same: `SiteFooter` takes `TFooter` and composes its own compound parts (`Top`, `Brand`) from `SiteFooter/components/` on an ink background. `Brand` is the tiled wordmark (`Tile`s with a `Logo` bunny cell). There is no `Bottom`: the copyright sits beside the links in `Top`. There is no site footer organism (agreed 2026-11-29).

The two `'use client'` exceptions are both in `navigation/components`, because they read the current path (agreed 2026-11-28):

- `OffcanvasMenu` holds the open state of the mobile menu through `useOffcanvasMenu`. It sits in `NavPill.Menu` and composes the `Drawer` molecule directly; there is no off-canvas organism. `transformMenuLinks` colours the rows by index from `MENU_ROW_VARIANTS` (yellow, pink, green, cycling).
- `DesktopNav` fills `NavPill.Links` and `NavPill.Action`, so its links and action can carry `aria-current="page"`.

Both read the pathname with `usePathname` and map links through `transformNavigationLinks` in `@helpers/adapters/navigation`, which sets `isCurrent`. The navigation data reaches the client bundle with them, which is three links and two actions.

## Add a module

1. Write the data type `type T<Name>ModuleData = TModuleBase & { … }` in `<domain>/modules/<Name>Module/<Name>Module.tsx`, with `type: typeof MODULE_TYPE.<KEY>`, and export it from the folder's `index.ts` with the component.
2. Add the key to `MODULE_TYPE` in `page/constants.ts`.
3. Add the data type to the `TModule` union in `page/types.ts`.
4. Add a `case` to `ModuleRenderer`. The `assertNever` default fails typecheck until you do.
5. Add `definitions/<page>/modules/<module>.ts` with a `create<Name>Module()` factory and list it in the page's `index.ts`.
