# Retro services and about pages

## Intent

Build the Services and About pages in the feature layer so their layout and components match the retro design (`Site-services` and `Site-about` in https://claude.ai/code/artifact/dabb42b3-c143-45ca-bd50-aedd3b228df3). Next step in the retro rebuild after Home.

## Goals

- `/services` matches the design: TileHero "OUR CRAFT", four service rows, Next launch CTA.
- `/about` exists and matches the design: OutlineHero "ABOUT US", "Who we are" split section, "Four ways we're different" reasons, Next launch CTA.
- Delete code touching these pages that isn't in the new designs.
- Two PRs, one per page, built in parallel with Orca.

## Non-goals

- No deletion of unused components that these pages don't touch (`Dialog`, `StatusHero`, `Confirmation`, `Reel` and so on stay).
- No "[What's included]" placeholder in service rows; it renders nothing until real copy exists (my call).
- No changes to Home, Work, header or footer.

## Approaches

- **A, picked:** each page is its own Orca child worktree off `main`, one agent each, one PR each. Services adds no module types (reuses `TEXT_HERO`, `SERVICE_DETAILS`, `NEXT_LAUNCH`), so only About touches `MODULE_TYPE`, `TModule` and `ModuleRenderer`. The two PRs don't overlap, so no shared setup step is needed.
- B: both agents start at once and each edits the shared registry files. Rejected: certain merge conflicts.
- Single agent: rejected, the user asked for Orca.

## Services PR (branch `justadamhopkins/services-and-about`, this worktree)

Page order: `TEXT_HERO`, `SERVICE_DETAILS`, `NEXT_LAUNCH`.

- Hero: keep `createTextHeroModule` (Our / craft, intro). Accent pink (design `#EE8FAE`, the default when `appearance` is absent).
- Service rows: rework `ServiceDetailsModule` and `ServiceDetailItem` to the design. Each row is a `ServiceDetail` with title, text, art and a "Start your project" action to `/contact` (visually hidden suffix " for <service>", lower-cased). The module sets colour by index, cycling `accentGreen`, `accentBlue`, `accentPink`, `accentYellow`, and `layout` alternates `artEnd` / `artStart`. The section header is a visually hidden `h2` "Our services". Row titles are `h3` per the features rule (design uses `h2`; my call).
- Copy: from the design (development text becomes "Sites that load fast and work on phones.").
- Art: add `Illustration` entries for website development, branding and care, drawn from the design's SVGs. Data names art with a constant (`'WEBSITE_DESIGN'` style), the module maps it to the illustration name.
- CTA: add `createNextLaunchModule` to the services definition (same data as Home).
- Delete: `definitions/services/modules/how-we-work.ts` and its entry. `HowWeWorkModule` stays (Home uses it). Remove any service-detail code these changes orphan.

## About PR (child worktree off `main`)

Page order: `OUTLINE_HERO`, `ABOUT_INTRO` (split section), `WHY_PIXELHOP`, `NEXT_LAUNCH`.

- Route `src/app/about/page.tsx` with metadata, and `AboutTemplate` (same shape as `ServicesTemplate`).
- `OutlineHeroModule` → `OutlineHero` with `text` "About us" and the lede; green (design `#5BA897`).
- About intro module → `SplitSection`: `Copy` with `h2` "Who we are" and the three paragraphs; `Art` with `Stage` (blue `#7C8FD6`, square, dotted grid) holding the cropped pixel bunny filling it. No sticker. Add a bunny `Illustration` from the design SVG if `Logo`/`Icon` can't fill the stage the same way.
- `WhyPixelhopModule`: restore from commit `11a3019` (removed from Home) and fit it to the design: green section, title "Four ways we're different", four reasons with no icons. Make `ReasonItem`'s `icon` optional (renders nothing when absent).
- `NEXT_LAUNCH` module, same data as Home.
- Register new module types in `constants.ts`, `types.ts` and `ModuleRenderer`.
- Domain: `marketing` (where `WhyPixelhopModule` lived). My call.

## Constraints

- Follow `docs/agents/features.md`, `atomic-design.md`, `class-recipe.md` and the memory conventions (no `className` props, `is`/`has` booleans, variants in recipes, single-value props).
- Responsive behaviour per the design's phone frames (`Site-services-phone`, `Site-about-phone`).
- Each PR passes `pnpm typecheck`, `pnpm lint`, `pnpm test`, and is checked visually against the design.
- Showcase any new or changed atoms on `/foundations`.

## Left to the builder

- Illustration SVG clean-up.
- Whether `Stage` needs a new variant for the dotted grid.
