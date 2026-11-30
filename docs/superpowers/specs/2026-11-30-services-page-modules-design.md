# Services page: modules, data and template

Date: 2026-11-30
Design: [Services desktop](https://claude.ai/artifact/U1aHvG5GJgDdsit8VDUwtN#artboard-Services), [Services mobile](https://claude.ai/artifact/U1aHvG5GJgDdsit8VDUwtN#artboard-Services-mobile)
Follows: [Services page: atomic layer](2026-11-30-services-page-atomic-design.md)

## Goal

Build `/services` on the atomic layer merged in #18 (`ServiceDetail`, `ServiceGrid` `stack`, `ProcessStep` / `Card` `accentInk`): module data types, feature modules, `ModuleRenderer` cases, the page definition, a template and the route. Same route → template → definition → modules flow as Home and Work. The end state is a fully rendered page Adam can review in the browser.

## Out of scope

- The current nav link colour per page (blue on Services; code: always yellow).
- More content in the service row's right-hand panel (lists, price, link).
- A shared service data source. Services keeps its own copy of the four services, as Work did for case studies.
- Any visual change to Home or Work.

## The page, top to bottom

| #   | Section                                                                   | Module                         | Organism                                | Headings     |
| --- | ------------------------------------------------------------------------- | ------------------------------ | --------------------------------------- | ------------ |
| 1   | Blue text hero: "Our **craft**" + intro                                   | `TextHeroModule` (accent)      | `TextHero`                              | h1           |
| 2   | Paper: "Our services", 4 split rows                                       | **New** `ServiceDetailsModule` | `ServiceGrid` `stack` + `ServiceDetail` | h2, rows h3  |
| 3   | Blue: "How we work", "Four steps to launch", cream sticker, ink last step | `HowWeWorkModule` (accent)     | `ProcessStepList` + `Sticker`           | h2, steps h3 |
| 4   | Ink CTA: "Got a project? Let's talk." + button                            | `CallToActionModule` (as is)   | `CallToAction`                          | h2           |

## Approaches

### How a page picks a module's colour

`TextHeroModule` hardcodes pink and `HowWeWorkModule` hardcodes Home's look. Services needs blue versions of both.

- **Chosen (by Adam): presentation data in the module data, kept sparing and grouped.** An optional `appearance` object on `TModuleBase`, holding one field today: `accent`, a theme colour name. Each module maps it to its own variants. A CMS can offer it as a select.
- Rejected: the template passes an accent through `ModuleRenderer`. Keeps data content-only, but the colour then lives outside the definition, and every module would need a renderer prop.
- Rejected: separate modules per look (`ServicesHeroModule`). Duplication.
- Shape: Adam rejected a `settings: { appearance: { … } }` wrapper as too deep and kept `appearance` at the top level. Presentation-only options can join `appearance` later; non-visual options go on the module itself, not into a catch-all.

### Data model variants considered for `appearance`

- **Chosen (by Adam): one shared `accent`** that each module maps to its full look.
- Rejected: a named preset (`preset: 'services'`). Names where it's used, not what it is, and each page needs a new preset.
- Rejected: a field per part (`section`, `note`, `lastStep`). Most control, but a type per module and the most room for pages to drift.

### Template

- **Chosen: a new `ServicesTemplate`**, matching the per-page templates decision from Work (Adam, Work round).

## The `appearance` model

`src/features/page/types.ts`:

```ts
export type TAccent = 'yellow' | 'pink' | 'blue';

export type TAppearance = {
  accent?: TAccent;
};

export type TModuleBase = {
  _key: string;
  /** Rendered as the section id. */
  anchorId?: string;
  /** Presentation only. Values are theme colour names, never variant keys. */
  appearance?: TAppearance;
};
```

- `TAccent` lists only colours that every accent-aware module can render as a section today (`onPrimary`, `accentPink`, `accentBlue`). No `green`: `SectionLayout` has no green option. Add a colour to `TAccent` when the section recipe gains it. (My call.)
- Values are theme colour names (`blue`), never variant keys (`accentBlue`). Modules translate with a module-level `as const satisfies Record<…>` map.
- Absent `appearance` or `accent` keeps the module's current look, so no existing definition must change.

## Module changes

### `TextHeroModule` (marketing)

- Destructures `appearance` and maps `appearance?.accent` through:

```ts
const heroVariantMap = {
  yellow: 'onPrimary',
  pink: 'accentPink',
  blue: 'accentBlue',
} as const satisfies Record<TAccent, ITextHeroProps['variant']>;
```

- No accent → `accentPink` (today's look). Work's `hero.ts` also sets `appearance: { accent: 'pink' }` explicitly, so the page says what it is. (My call.)
- `HighlightTitle` stays `variant="secondary"` (paper) on every accent.

### `HowWeWorkModule` (services)

The accent sets three things at once:

| `accent`    | Section (`ProcessStepList` `variant`) | Sticker     | Last step      |
| ----------- | ------------------------------------- | ----------- | -------------- |
| none (Home) | `primary` (paper)                     | `primary`   | `accentYellow` |
| `yellow`    | `onPrimary`                           | `secondary` | `accentInk`    |
| `pink`      | `accentPink`                          | `secondary` | `accentInk`    |
| `blue`      | `accentBlue`                          | `secondary` | `accentInk`    |

- One module-level map keyed by `TAccent | 'none'` to `{ section, note, lastStep }`, typed with `satisfies`. `transformSteps` takes the last-step variant as an argument instead of reading `stepVariantMap`.
- Home's definition doesn't change and renders as today.
- On a coloured section the `SectionHeader` keeps `variant="primary"` (ink text), the same as on paper.

### `CallToActionModule`

No change. Ink is its only look; it ignores `appearance`.

## New module: `ServiceDetailsModule`

`src/features/services/modules/ServiceDetailsModule/`, with its item in `components/ServiceDetailItem/`.

```ts
export type TServiceDetail = {
  slug: string;
  title: string;
  text: string;
};

export type TServiceDetailsModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.SERVICE_DETAILS;
  eyebrow?: string;
  title: string;
  intro?: string;
  services: TServiceDetail[];
};
```

- Its own types, not shared with `ServicesModule`'s `TService` (no `href`; adds `slug`).
- Renders `ServiceGrid` with `id={anchorId}`, `variant="primary"` (paper), `layout="stack"`, `getId` by `slug`, and `<SectionHeader eyebrow title intro />` as children.
- `ServiceDetailItem` (`IServiceDetailItem`, props by name) renders `<ServiceDetail id={slug} title={title}>{text}</ServiceDetail>`. `slug` becomes the row's anchor (`/services#design`), matching the board.
- Ignores `appearance` for now (paper only).

## Wiring

- `MODULE_TYPE.SERVICE_DETAILS` in `page/constants.ts`.
- `TServiceDetailsModuleData` in the `TModule` union.
- A `case` in `ModuleRenderer`.

## Page definition

`src/features/page/definitions/services/`, `index.ts` exports `SERVICES_PAGE: TPageDefinition` with modules in this order. Copy is from the board.

- `modules/hero.ts`: `_key: 'hero'`, title `Our`, highlight `craft`, intro `Everything a small business needs to launch online or rebrand, from one studio.`, `appearance: { accent: 'blue' }`.
- `modules/service-details.ts`: `_key: 'service-details'`, title `Our services`, services:
  - `design`: `Website design`, `A custom design shaped around your business.`
  - `development`: `Website development`, `Fast, solid sites built with AI-native tools.`
  - `branding`: `Branding and rebrands`, `A new look, or a fresh one, that fits your business.`
  - `care`: `Care and updates`, `We keep your site up to date after launch.`
- `modules/how-we-work.ts`: `_key: 'how-we-work'`, `anchorId: 'process'`, eyebrow `How we work`, title `Four steps to launch`, note `Fast turnaround`, `appearance: { accent: 'blue' }`, steps:
  - `01` Chat: `Tell us about your business and what you need.`
  - `02` Design: `We design your site and shape it with you.`
  - `03` Build: `We build it with AI-native tools.`
  - `04` Launch: `Your new site goes live.`
- `modules/cta.ts`: `_key: 'cta'`, title `Got a project?`, highlight `Let's talk.`, action `{ label: 'Start your project', href: '/contact' }`.

The board's copy says "AI-native tools" where Home says "latest technology" / "latest tools". Home is unchanged; Services uses the board's wording.

Factories import only their module's data type and `MODULE_TYPE`, and omit optional keys rather than setting them to `undefined`.

## Template and route

- `src/components/_templates/ServicesTemplate/` (`ServicesTemplate.tsx`, `index.ts`): `IServicesTemplateProps { pageData: TPageDefinition }`, same `ListRenderer` + `ModuleRenderer` body as `WorkTemplate`.
- `src/app/services/page.tsx`: `<ServicesTemplate pageData={SERVICES_PAGE} />`, `metadata` title `Services | Pixelhop`, description = the hero intro.

## Docs

`docs/agents/features.md`, Rules:

- Replace "Modules own colour… Data holds content only" with: modules own colour. Data may carry presentation only in the optional `appearance` object on `TModuleBase`, sparingly. Its values are theme colour names (`accent: 'blue'`), never variant keys; the module maps them to variants. Absent `appearance` means the module's default look.
- Update the "Page definitions are serialisable data" rule to allow `appearance` and keep banning variant names.
- Add `services` page to the domains/flow notes if it lists pages.

## Left to the builder

- Exact name of the `HowWeWorkModule` look map and its value keys.
- Whether `ServiceDetailsModule` needs a `transform…` function or passes fields by name in `render`.

## Checks

`pnpm typecheck`, `pnpm lint`, `pnpm build`, then a browser check of `/services` at 390px and 1440px against the board:

- One `h1`; section titles `h2`; row and step titles `h3`.
- Blue hero with paper highlight; paper services section with four split rows; blue process section with cream sticker and ink last step; ink CTA with yellow highlight.
- `/services#design` scrolls to the first row; the Services nav link is marked current.
- `/` and `/work` look unchanged.

No test files.
