# Retro homepage

## Intent

The retro organisms are built (`2026-12-13-retro-organisms-design.md`). Rebuild the home page to match the retro home design: canvas `dabb42b3`, page Retro site, boards `Home-retro` (desktop) and `Home-retro-phone`. Every section, its copy and its icons match the boards. The page is responsive. Each section is a feature module that gives the domain content to a generic organism.

## Goals

- Home renders, in order: Hero, Latest project, Services bento, Chat to launch, Next launch CTA.
- Copy is the design's, word for word.
- Every icon and sticker on the boards is there: hero browser shot, hopping bunny, pixel dots, "Built right • built fast" ring, "AI-native" oval, "Launching soon" sticker, `website-design` tile art, arrow circles, arrow icons on pill buttons.
- Desktop matches `Home-retro`, phone matches `Home-retro-phone`, and widths between reflow cleanly (board breakpoints: 980px is `lg`, 640px is `sm`).
- Dead home code from the old design is removed.

## Non-goals

- Other pages, apart from the compile and look changes that come from shared modules (How we work is also on Services).
- Header and footer (already built).
- New organisms.

## Anti-goals

- Content, copy or page names in organisms.
- ReactNode slot props on organisms; art goes in as children of compound parts.
- `<br>` or presentation in page data.

## Constraints

- `docs/agents/features.md`, `atomic-design.md` and `class-recipe.md` hold: serialisable page data, modules own colour, server components only, `transform<Thing>` helpers, `T`-prefixed data types, one `h1`.
- No tests or Storybook. Checks: `pnpm typecheck`, `pnpm lint`, `pnpm test`.

## Approaches

1. **Modules compose the design's extras from existing parts; organisms change only where they can't show what the design shows.** Picked (user, 2026-12-14). Keeps organisms dumb and reuses the compound parts built for this.
2. Move hero art, stickers and tile art into organism props. Rejected: puts content in organisms and adds slot props.
3. Home-only organisms. Rejected: breaks "name by what it is".

## Decisions

### Copy (design, word for word)

- Hero: title "Your first proper website." highlight "Built right."; intro "An AI-native studio helping businesses launch and rebrand, working directly with you, no layers in between. We use current AI tools, so your site goes live sooner."; actions "Start your project" (`/contact`), "See our work" (`/work`). Ring "Built right • built fast" is the `sticker-ring` icon (text baked in); "AI-native" is the `Sticker` atom oval.
- Latest project: title "Our latest project", header action "See all work" (`/work`). Card: tag "Web design", "Speech Hoppy", "[One line on the project and what we built]", "View project", "Launching soon" sticker is the `sticker-round` icon (text baked in).
- Services: title "Four jobs we take on", header action "See all services" (`/services`). Tiles: Website design "A custom design shaped around your business."; Website development "Sites that load fast and work on phones."; Branding and rebrands "A new look, or a fresh one, that fits your business."; Care and updates "We keep your site up to date after launch.". All link to `/services`.
- Chat to launch: title "Chat to launch", note "Fast turnaround: chat to launch in [X] weeks". Steps: Chat "Tell us about your business and what you need."; Design "We design your site and shape it with you."; Build "We build it. You see it as it goes."; Launch "Your new site goes live.".
- Next launch: title "Next launch: yours.", action "Start your project" (`/contact`), slot "Your site here".

### Modules

| Section        | Module                              | Organism          | Notes                                                                                                                                                                                          |
| -------------- | ----------------------------------- | ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hero           | `HeroModule` (marketing)            | `Hero`            | Art: browser shot in `Hero.Art`, `sticker-ring` `Icon` and "AI-native" oval `Sticker`. Hero `label` sticker goes from the text column (not on the board); the data's `label` field is removed. |
| Latest project | `FeaturedWorkModule` (work)         | `ProjectList`     | Header pill action replaces footer text link; `eyebrow` removed. Yellow card, pink stage.                                                                                                      |
| Services       | `ServicesModule` (services)         | `ServiceGrid`     | Header pill action; `eyebrow` removed. Tile colours green, blue, pink, yellow, set in module. First tile shows `website-design` icon via `ServiceCard.Art`.                                    |
| Chat to launch | `HowWeWorkModule` (services)        | `ProcessStepList` | All bands `accentYellow`, no numbers shown, note right of title. `eyebrow` becomes optional (Services page keeps its own).                                                                     |
| Next launch    | `NextLaunchModule` (new, marketing) | `CallToAction`    | Yellow section, ink button, `BrowserSlotCard` slot. New `MODULE_TYPE.NEXT_LAUNCH`, union member, renderer case, factory.                                                                       |

Section header actions render through the shared `Action` component as `SectionHeader` children.

### Organism changes

Only where a board look can't be reached with current parts or variants: add a variant or part, never content. Known gap: `ProjectCard.Sticker` renders the `Sticker` atom, but the board shows the `sticker-round` icon; it takes an icon name from the module instead of a label (the `sticker` data field becomes an icon choice, e.g. `LAUNCHING_SOON`, mapped to the icon in the module). Examples to check: `ProjectCard` yellow body, step bands without a visible number, hero art holding stickers in place. Each change also goes on /foundations.

### Removals

- `WhyPixelhopModule`, `MODULE_TYPE.WHY_PIXELHOP`, its `TModule` member, its `ModuleRenderer` case, `home/modules/why-pixelhop.ts`, and doc mentions. `ReasonList` organism stays (About uses it).
- Module data fields no longer used: hero `label`, `eyebrow` on Featured work and Services, the Featured work footer action if replaced by the header action.
- Any icon, variant or helper left with no user after the above.

## Calls made without asking (check these)

- Board confirmed by user: canvas `dabb42b3`, Retro site home. Design approved 2026-12-14.

- `NextLaunchModule` name and marketing domain.
- Hero's text-column label sticker is removed, since the board has none.
- How we work restyle also changes the Services page's steps section (shared module), with Services keeping its eyebrow.

## Left to the builder

- Exact values from board markup (`read_file` on canvas `dabb42b3`, `project/Home-retro.dc.html` and `project/Home-retro-phone.dc.html`).
- Which organism gaps are real after comparing with the boards.
- Commit grouping (conventional commits, no co-author lines).
