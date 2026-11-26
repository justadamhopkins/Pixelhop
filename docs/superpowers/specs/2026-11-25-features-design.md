# Feature layer and Home page

Date: 2026-11-25

## Goal

Add the feature layer that sits between the generic organisms and the pages, and use it to build the real Home page from the Home board of the "Pixelhop neo brutalism ideas" canvas (https://claude.ai/artifact/U1aHvG5GJgDdsit8VDUwtN).

Organisms are generic and hold no content. The feature layer is where real content meets them, under names that say where they're used (`WhyPixelhopModule`, not `ReasonList`). Pages are described by serializable page definitions built from `create…Module()` functions, so the content can later come from a CMS without changing the modules.

The structure follows Speech Hoppy (`Speech-Hoppy/src/features`, `features/page/ModuleRenderer`, `components/_templates/HomeTemplate`).

## Non-goals

- Header, mobile menu and footer.
- Other pages (Work, Services, About, Contact). Links to them 404 for now.
- A CMS. Definitions are static TypeScript.
- Final copy. The board's placeholder copy (`[X] weeks`, `[Client name]`, the project line, `hello@pixelhop.example`) goes in as it is.

## Anti-goals

- Page definitions that hold JSX, functions, component types or variant names. That would block the CMS move.
- Client components in the feature layer. Modules stay server components.

## Flow

```text
src/app/page.tsx
  → HomeTemplate pageData={HOME_PAGE}
    → ListRenderer over pageData.modules
      → ModuleRenderer switch (module.type)
        → <Name>Module (feature adapter, server)
          → organism + molecules
```

## Decisions

| Decision                   | Choice                                                                                                                                                                                                                                                                                                                                                                                   |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Who owns colour            | The module. Section `variant`, button variants, tile and step colours are set in module code. Data holds content only. A second colour for a module means a code change.                                                                                                                                                                                                                 |
| Highlighted title words    | Strings in data: `title` plus optional `highlight`. The module renders `{title} <Highlight>{highlight}</Highlight>`.                                                                                                                                                                                                                                                                     |
| Links to pages not built   | Real paths (`/work`, `/services`, `/contact`) even though they 404 for now.                                                                                                                                                                                                                                                                                                              |
| Compound cards from server | Move each card's context out of the root file into `<Name>Provider.tsx` (`'use client'`) next to it. The root file drops `'use client'` and `useMemo`, so a server module can use `ProjectCard.Title` and `<ProjectCard as={Link}>`. Parts stay `'use client'` and import the hook from `../../<Name>Provider`. The card API doesn't change. Applies to `ProjectCard` and `ServiceCard`. |

## Approaches considered for the client cards

| Approach                                                 | Trade-off                                                                                                 |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| **Provider file next to the root (chosen)**              | One new file per card. No client code in features, compound API unchanged.                                |
| A `'use client'` adapter component in the feature domain | Cards untouched, but every compound card needs a client adapter in the feature layer.                     |
| `'use client'` on the whole module                       | No new files, but the organism and section header ship as client code.                                    |
| Remove context from the cards                            | No client JS, but parts need `variant` and `layout` passed by hand, which reverses the 2026-11-15 choice. |

Server code can't use dot access on a `'use client'` module (React throws "You cannot dot into a client module from a server component"), and `next/link` is a server function under `react-server`, so it can't be passed as `as` into a client component. That rules out leaving the cards as they are.

Known limit: `<ProjectCard.Cta as={Link}>` still needs a client caller, because `Cta` reads the context. Home makes the whole card the link, so it isn't affected.

## Folder layout

```text
src/features/
  page/
    constants.ts                  MODULE_TYPE, TModuleType
    types.ts                      TModuleBase, TModule union, TPageDefinition
    ModuleRenderer/               switch on module.type, assertNever default
    definitions/
      home/
        index.ts                  HOME_PAGE, module order
        modules/<module>.ts       create<Name>Module() factories
  shared/
    components/
      Action/                     TAction → Button or TextLink
      SectionHeader/              eyebrow / title / intro / action → SectionLayout parts
  marketing/modules/   HeroModule, WhyPixelhopModule, ContactModule
  services/modules/    ServicesModule, HowWeWorkModule
  work/modules/        FeaturedWorkModule
  testimonials/modules/ TestimonialsModule
src/components/_templates/HomeTemplate/
src/app/page.tsx
```

Each module folder holds `<Name>Module.tsx` (data type `I<Name>ModuleData` and the component) and `index.ts` exporting both.

## Shared types

Feature data types are the client boundary, the shape a future query layer will emit. They are `T`-prefixed `type` aliases, never derived from component or organism props, and each list item or nested object has its own named type (`TProject`, `TService`, `THeroTile`). See `docs/agents/features.md`.

```ts
// features/page/types.ts
export type TModuleBase = {
  _key: string;
  anchorId?: string; // rendered as the section id
};
export type TModule = THeroModuleData | TWhyPixelhopModuleData | …;
export type TPageDefinition = {
  modules: TModule[];
};
```

`MODULE_TYPE` values: `HERO`, `WHY_PIXELHOP`, `SERVICES`, `FEATURED_WORK`, `HOW_WE_WORK`, `TESTIMONIALS`, `CONTACT`. `TModuleType = TValueOf<typeof MODULE_TYPE>`; add `TValueOf` to `src/types/utils.ts`.

Actions:

```ts
// features/shared/components/Action
export type TAction = {
  label: string;
  href: string;
};
```

Actions carry no variant or kind. Each module decides how to render them (Button, TextLink, which variant, which icon). `Action` is a small server helper only if two or more modules render actions the same way; otherwise the module renders `Button`/`TextLink` directly (builder's call).

`SectionHeader` (`features/shared/components`, a feature component, not an organism) takes `eyebrow?`, `title`, `intro?`, `variant` (`primary` | `onInk`) and `children` (the header action) and renders `SectionLayout.Header` > `HeadingGroup` > `Eyebrow` / `Title` / `Intro`. It removes the same 15 lines from every section module.

## Modules

Data fields are content only. "Module sets" lists what the module decides in code.

| Module               | Organism          | Data                                                                                                                                                      | Module sets                                                                                                                                                         |
| -------------------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `HeroModule`         | `Hero`            | `label`, `title`, `highlight?`, `intro`, `primaryAction`, `secondaryAction?`, `tiles: THeroTile[]`                                                        | Primary Button with `arrow-right`, secondary Button `variant="secondary"`. Tile colours by position: `primary`, `accentBlue`, `accentPink`, `secondary`, repeating. |
| `WhyPixelhopModule`  | `ReasonList`      | `eyebrow`, `title`, `reasons: TReason[]`, where `TReason.icon` is a content key (`AI_NATIVE`, `FAST_TURNAROUND`, `DIRECT_TO_TEAM`, `ATTENTION_TO_DETAIL`) | Section `onPrimary`. A module-level map from icon key to `TReasonIcon`.                                                                                             |
| `ServicesModule`     | `ServiceGrid`     | `eyebrow`, `title`, `action` (header link), `services: TService[]`                                                                                        | Header TextLink with `arrow-right`. `ServiceCard as={Link}`, tag `accentGreen` `case="sentence"`.                                                                   |
| `FeaturedWorkModule` | `ProjectList`     | `eyebrow`, `title`, `projects: TProject[]` (`image: TProjectImage`), `footerAction`                                                                       | Section `accentBlue`. `ProjectCard as={Link}` featured layout, tag `case="sentence"`. Footer TextLink with `arrow-right`.                                           |
| `HowWeWorkModule`    | `ProcessStepList` | `eyebrow`, `title`, `note?` (the sticker text), `steps: TProcessStep[]`                                                                                   | Header Sticker `variant="primary"` `case="sentence"`. Last step `accentYellow`.                                                                                     |
| `TestimonialsModule` | `QuoteBlock`      | `eyebrow`, `title`, `testimonial: TTestimonial`                                                                                                           | Section `accentPink`.                                                                                                                                               |
| `ContactModule`      | `CallToAction`    | `eyebrow`, `title`, `highlight?`, `intro`, `action`, `email: TEmailLink`                                                                                  | Button `onInk` `xl` with `arrow-right`. "Prefer email?" line with a `mailto:` TextLink.                                                                             |

Every module passes `id={anchorId}` to its organism.

## Home page definition

`features/page/definitions/home/index.ts`:

```ts
export const HOME_PAGE: TPageDefinition = {
  modules: [
    createHeroModule(),
    createWhyPixelhopModule(),
    createServicesModule(),
    createFeaturedWorkModule(),
    createHowWeWorkModule(),
    createTestimonialsModule(),
    createContactModule(),
  ],
};
```

Each `modules/<module>.ts` (`hero.ts`, `why-pixelhop.ts`, `services.ts`, `featured-work.ts`, `how-we-work.ts`, `testimonials.ts`, `contact.ts`) imports only its module's data type and `MODULE_TYPE`, and returns the board copy:

| Module        | Copy (from the Home board)                                                                                                                                                                                                                                                                                                                                                                                               |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Hero          | Label "AI-native web studio". Title "Your first proper website." highlight "Built right." Intro "An AI-native studio helping small businesses launch and rebrand, working directly with you, no layers in between." Actions "Start your project" → `/contact`, "See our work" → `/work`. Tiles 01 Website design, 02 Website development, 03 Branding and rebrands, 04 Care and updates → `/services`.                   |
| Why Pixelhop  | "01 Why Pixelhop", "Four ways we're different". AI-native / We work with the latest AI tools and technology. Fast turnaround / We turn work around fast. Direct to the team / You work with the people doing the work. No layers of bureaucracy. Attention to detail / We pay close attention to every detail.                                                                                                           |
| Services      | "02 Services", "What we do", "See all services" → `/services`. Design 01 Website design / A custom design shaped around your business. Build 02 Website development / Fast, solid sites built with the latest technology. Brand 03 Branding and rebrands / A new look, or a fresh one, that fits your business. Support 04 Care and updates / We keep your site up to date after launch. CTA "Learn more" → `/services`. |
| Featured work | "03 Featured work", "Our latest project". Web design / Speech Hoppy / [One line on the project and what we built] / sticker "Launching soon" / "View project" → `/work`. Footer "See all work" → `/work`.                                                                                                                                                                                                                |
| How we work   | "04 How we work", "Four steps to launch", note "Fast turnaround: chat to launch in [X] weeks". 01 Chat / Tell us about your business and what you need. 02 Design / We design your site and shape it with you. 03 Build / We build it with the latest tools. 04 Launch / Your new site goes live.                                                                                                                        |
| Testimonials  | "05 Testimonials", "What clients say". Sticker "Sample quote", quote "[A short quote from a real client goes here once collected.]", "[Client name]", "[Business name]".                                                                                                                                                                                                                                                 |
| Contact       | `anchorId: 'contact'`. "06 Contact", title "Got a project?" highlight "Let's talk." Intro "Tell us about your business and what you need. You'll talk directly with the people who build your site." Action "Start your project" → `/contact`. Email "hello@pixelhop.example".                                                                                                                                           |

The project image is a placeholder: copy `src/app/foundations/placeholder.svg` to `public/images/placeholder.svg` and reference it by path. `next/image` serves `.svg` sources unoptimised by itself (`dangerouslyAllowSVG` is off), so the module passes no `unoptimized` prop.

## Template and route

- `src/components/_templates/HomeTemplate/HomeTemplate.tsx`: takes `pageData: TPageDefinition` and renders `ListRenderer` over `pageData.modules` with `getId` = `_key` and `ModuleRenderer` per item, as Speech Hoppy does. Templates import `@features/page` for this; record it as an agreed exception in the atomic design import rules.
- `src/app/page.tsx`: `<HomeTemplate pageData={HOME_PAGE} />`. Replaces the current placeholder page. Add page `metadata` (title and description) using the hero copy.

## Card provider split

For `ProjectCard` and `ServiceCard`:

1. New `<Name>Provider.tsx` with `'use client'`: the `createContext` call, `<Name>Provider` and `use<Name>Context`.
2. `<Name>.tsx` drops `'use client'` and `useMemo`. It renders `<Name>Provider variants={…}` around `Card` and still attaches the parts.
3. Parts import `use<Name>Context` from `../../<Name>Provider`.
4. `/foundations` keeps working unchanged.

## Config and docs

- Add the `@features/*` alias to `tsconfig.json` and `vitest.config.ts`.
- New `docs/agents/features.md`: the flow, folder layout (components shared across domains go in `features/shared/components`; `page/` holds only the page machinery), the serializable-data rule, "modules own colour", and how to add a module (data type, `MODULE_TYPE`, `TModule`, `ModuleRenderer` case, definition factory). Link it from `AGENTS.md`.
- `docs/agents/project-structure.md`: add `src/features`.
- `docs/agents/atomic-design.md`: pages are now route → template → page definition; templates may import `@features/page`.
- `docs/agents/coding-standards.md`: compound context goes in `<Name>Provider.tsx` next to the root, not at the top of the root file.
- Update the `client-wrapper-pages` memory and `docs/agents/claude-memory.md` to match.

## Verification

- No new tests or stories, as in earlier rounds (builder's call recorded here; add tests if a module grows logic beyond mapping).
- `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build`.
- Visual check of `/` on the dev server against the Home board at 1440px and 390px, and `/foundations` still renders the cards.

## Left to the builder

- Whether `Action` is a shared helper or each module renders its own Button or TextLink.
- Page `metadata` wording.
- Exact image width and height for the placeholder.
