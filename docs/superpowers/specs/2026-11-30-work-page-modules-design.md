# Work page: modules, data and template

Date: 2026-11-30
Design: [Work desktop](https://claude.ai/artifact/U1aHvG5GJgDdsit8VDUwtN#artboard-Work), [Work mobile](https://claude.ai/artifact/U1aHvG5GJgDdsit8VDUwtN#artboard-Work-mobile)
Follows: [Work page: atomic layer](2026-11-30-work-page-atomic-design.md)

## Goal

Build `/work` on top of the atomic layer that already exists (`TextHero`, `CaseStudy`, `ProjectList`, `CallToAction`). That means the module data types, the feature modules, the `ModuleRenderer` cases, the page definition, a template and the route. It follows the same route → template → definition → modules flow as Home.

## Out of scope

- Real case study copy. The board has placeholders, and they stay as placeholders.
- `/work/[slug]` pages.
- Changes to `SiteHeader`, `SiteFooter`, `ContactModule`, or the Home page and its data.
- A shared project data source (see Approaches).

## The page, top to bottom

| #   | Section                                   | Module                       | Organism                    |
| --- | ----------------------------------------- | ---------------------------- | --------------------------- |
| 1   | Pink text hero: "Work", "Our work", intro | **New** `TextHeroModule`     | `TextHero`                  |
| 2   | Paper case study list: Speech Hoppy       | **New** `CaseStudiesModule`  | `ProjectList` + `CaseStudy` |
| 3   | Ink CTA: "Next launch: yours." + button   | **New** `CallToActionModule` | `CallToAction`              |

## Approaches

### Project data

- **Chosen (by Adam): B, each module keeps its own copy, as Home does.** The work page definition holds the full Speech Hoppy record in `case-studies.ts`, separate from Home's `featured-work.ts`.
- Rejected: A, one shared record per project that both definitions read from. It gives one place to edit the copy, but it adds a new kind of data folder, and Adam wants to follow Home's pattern.
- Accepted cost: the tag, title, description and image appear in two definitions and can drift apart. Keep them in step by hand until a CMS replaces the definitions.

### Case study text blocks

- **Chosen (by Adam): A, fixed fields** `brief: string` and `whatWeDid: string`. The module supplies the headings "The brief" and "What we did", so every case study reads the same way and data can't misspell a label.
- Rejected: B, a `details: { title, body }[]` list. More flexible per project, but it puts headings in data and lets case studies drift apart in structure.

### Template

- **Chosen (by Adam): B, a new `WorkTemplate`** next to `HomeTemplate`. Nothing that exists today changes.
- Rejected: A, renaming `HomeTemplate` to `PageTemplate` and sharing it. It avoids an identical file per page, but Adam wants a template per page.

### CTA module

- **Chosen (my call): a new `CallToActionModule`** in `marketing`. The board's CTA has only a title and a button.
- Rejected: making `ContactModule`'s `eyebrow`, `intro` and `email` optional. That blurs what the contact module is, and the no-email rule means new sections shouldn't carry an email field.

## Module types

Add to `MODULE_TYPE` in `features/page/constants.ts`: `TEXT_HERO`, `CASE_STUDIES`, `CALL_TO_ACTION`. Add each data type to the `TModule` union and a `case` to `ModuleRenderer`.

### `TextHeroModule`

`src/features/marketing/modules/TextHeroModule/`. In `marketing`, not `work`, because Services, About and Contact will reuse it.

```ts
export type TTextHeroModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.TEXT_HERO;
  eyebrow?: string;
  title: string;
  highlight?: string;
  intro?: string;
};
```

- Renders `TextHero` with `id={anchorId}`, `variant="accentPink"`, `eyebrow`, `intro`, and `title` as `<HighlightTitle title highlight variant="secondary" />` (paper highlight on pink).
- Colour (my call): the module hard-codes `accentPink` for now, because Work is the only page using it. When Services (blue) or About (yellow) reuse it, that round decides how a page picks the hero colour without putting variant names in data.

### `CaseStudiesModule`

`src/features/work/modules/CaseStudiesModule/`, with its item component in `components/CaseStudyItem/`.

```ts
export type TCaseStudyImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type TCaseStudy = {
  slug: string;
  tag: string;
  title: string;
  description: string;
  brief: string;
  whatWeDid: string;
  sticker?: string;
  image: TCaseStudyImage;
};

export type TCaseStudiesModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.CASE_STUDIES;
  caseStudies: TCaseStudy[];
};
```

- Its own types, not imported from `FeaturedWorkModule`. `TCaseStudy` has no `href` or `ctaLabel` and adds `brief` and `whatWeDid`.
- Renders `ProjectList` (`id={anchorId}`, `variant="primary"`, paper) with no section header, and `ProjectList.Items` keyed by `slug`.
- `CaseStudyItem` (`ICaseStudyItem`, props passed by name) renders `CaseStudy variant="accentPink"`:
  - `CaseStudy.Media` with `next/image` `fill`, `sizes="(min-width: 48rem) 63vw, 100vw"`, and the real `alt`. The card isn't a link, so the screenshot isn't decorative.
  - `CaseStudy.Sticker` only when `sticker` is set.
  - `CaseStudy.Body` → `CaseStudy.Content` (`Tag case="sentence"`, `Title` as `h2`, `Description`), then `CaseStudy.Detail title="The brief"` and `CaseStudy.Detail title="What we did"`.
- Mapping `TCaseStudy[]` to item props, if it needs more than passing fields by name, goes in a `transformCaseStudies` function above the component.

### `CallToActionModule`

`src/features/marketing/modules/CallToActionModule/`.

```ts
export type TCallToActionModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.CALL_TO_ACTION;
  title: string;
  highlight?: string;
  action: TAction;
};
```

- Renders `CallToAction` with `id={anchorId}`, `title` as `<HighlightTitle title highlight />` (default yellow highlight on ink), and `<Action action variant="onInk" size="xl" hasArrow />` as its child.
- No eyebrow, intro or email. Add optional fields when a page needs them.

## Shared component change

`HighlightTitle` gains an optional `variant` prop typed from `THighlightVariants['variant']`, passed to `Highlight`. Default unchanged (`primary`, yellow), so Home doesn't change.

## Page definition

`src/features/page/definitions/work/`:

- `index.ts` exports `WORK_PAGE: TPageDefinition` with modules in order: `createTextHeroModule()`, `createCaseStudiesModule()`, `createCallToActionModule()`.
- `modules/hero.ts`: `_key: 'hero'`, eyebrow `Work`, title `Our`, highlight `work`, intro `Websites for business owners launching their first site, rebranding, or replacing a dated one.`
- `modules/case-studies.ts`: `_key: 'case-studies'`, one case study: slug `speech-hoppy`, tag `Web design`, title `Speech Hoppy`, description `[One line on the project and what we built]`, brief `[What Speech Hoppy needed from its site]`, whatWeDid `[Design, build and anything else we delivered]`, sticker `Launching soon`, and the same image as Home (`/images/work/speech-hoppy.webp`, 1379×920, same alt).
- `modules/cta.ts`: `_key: 'cta'`, title `Next launch:`, highlight `yours.`, action `{ label: 'Start your project', href: '/contact' }`.

Factories import only their module's data type and `MODULE_TYPE`, and omit optional keys rather than setting them to `undefined`.

## Template and route

- `src/components/_templates/WorkTemplate/` (`WorkTemplate.tsx`, `index.ts`): `IWorkTemplateProps { pageData: TPageDefinition }`, the same `ListRenderer` + `ModuleRenderer` body as `HomeTemplate`.
- `src/app/work/page.tsx`: renders `<WorkTemplate pageData={WORK_PAGE} />` and exports `metadata` with title `Work | Pixelhop` and the hero intro as the description (placeholder copy; Adam can change it).

## Docs

- `docs/agents/features.md`: mention `HighlightTitle`'s `variant`, and that modules choose it.

## Left to the builder

- Whether `CaseStudiesModule` needs a `transformCaseStudies` function or can pass fields by name inside `render`.
- File names inside each module folder, following the existing modules.

## Checks

`pnpm typecheck`, `pnpm lint`, `pnpm build`, and a browser check of `/work` at 390px and 1440px against the board: one `h1`, the case study title as `h2`, detail titles as `h3`, paper highlight on the hero, yellow on the CTA, and the Work nav link marked current. `/` should look unchanged. No test files.
