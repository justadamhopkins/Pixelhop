# Retro organisms

## Intent

Retro atoms and molecules are done (`2026-12-12-retro-atoms-molecules-design.md`). Build the organism layer the site pages need, from canvas `dabb42b3` boards `Retro-organisms` 1 to 5 and the `Site-*` pages. Organisms stay dumb and business agnostic: no content, no names that say where they're used. The feature layer is separate work by the user. Old-design components no longer needed are deleted.

## Goals

- Every organism a retro site page uses exists, styled only with `retro-*` tokens, built from atoms and molecules.
- Two new atoms the organisms need: `Stage` and `Reel`.
- Old-design components with no place in the retro site are deleted, with the modules that use them.
- Each organism shown on /foundations.

## Non-goals

- Form atoms, molecules and the contact form organism (all states). Later, separate work.
- Header, mobile menu and footer organisms. They stay in the feature layer (agreed 2026-11-28/29), composed from `NavPill`, `Dialog`, `LinkGroup` and friends.
- Feature work: new modules, content, wiring new organisms into pages. Features get only the edits needed to compile.
- Removing v1 tokens (`theme.css`, `type.css`, `primitives.css`).
- The reel "jam" animation on the board (no page uses it).

## Anti-goals

- Organisms that know their page (`AboutIntro`, `NextLaunch`, `NotFound`).
- Hard-coded copy.
- ReactNode slot props; god components with props that switch parts on and off.

## Constraints

- `docs/agents/atomic-design.md` and `docs/agents/class-recipe.md` hold: recipe in `<Name>.variants.ts`, `variant` is colour only from the fixed list, no `className` prop, native children types, no external spacing, imports from the same level or lower.
- Section header as `children` from `SectionLayout` parts; actions via `ActionRow` / `ActionGroup`; heroes build their own `h1`.
- Single values are named string props, not children (memory: single-value props).
- No tests or Storybook. Checks: `pnpm typecheck`, `pnpm lint`, `pnpm test`.
- Breakpoints: board 980px is `lg`, 640px is `sm`.
- Utility classes over inline vars: single values via `@theme` namespaces, `@utility` only for combinations.

## Approaches

1. **Restyle existing organisms in place, add new ones only for sections nothing covers.** Picked. Smallest diff, keeps compound APIs features already use.
2. Rebuild every organism from the boards under board names. Rejected: caller churn for names alone.
3. Page-specific organisms (one per board section). Rejected: breaks the business-agnostic rule.

Reel animation:

1. **Plain CSS keyframe.** Picked. No JS, server component, matches the board.
2. Motion (installed, used by `HeadRoom`). Rejected: forces `'use client'` and hydration for a one-shot animation.
3. Slot-machine library. Rejected: new dependency for one keyframe.

## Decisions

### New atoms

**Stage.** Framed colour field that holds art as children. 3px ink stroke, 28px radius (board `ab-stage`). `variant`: `accentGreen` (hero), `accentBlue` (about). `hasDots` adds the dot grid (`ab-bstage`: 1.5px ink dots on a 24px grid). Hero's scattered pixel squares and the bunny hop belong to `Hero`, not `Stage`.

**Reel.** One column of a slot reel. Children are the symbols (characters or icons); the last child is where it lands.

- Cells styled from the recipe with `*:` (1em tall, centred). No wrapper part.
- Lands with `translate: 0 calc(-100% + 1em)`, so it works for any symbol count. A one-symbol reel doesn't move: the 500 "OOPS" reels need no flag.
- One `--animate-reel-spin` token (board: 3.4s, `cubic-bezier(.6,0,.25,1.12)`, once, forwards). All reels spin together and land together (user's call: no stagger).
- `motion-reduce`: no animation, shows the last symbol.
- `variant` colours the column: `primary` (yellow), `secondary` (cream), `accentBlue`, `accentGreen`.
- Sized in `em`; the organism sets font size. Outer border, radius and dividers belong to the organism.
- `aria-hidden`. The organism names the whole display ("404").

### Organisms

| Board section                   | Pages                       | Organism                                 | Built from                                                             |
| ------------------------------- | --------------------------- | ---------------------------------------- | ---------------------------------------------------------------------- |
| Hero                            | Home                        | `Hero` (restyle)                         | ActionRow, ActionGroup, Stage, BrowserFrame, Sticker (oval), Logo mark |
| Latest project, case study list | Home, Work                  | `ProjectList` (restyle)                  | ProjectCard / CaseStudy as children                                    |
| Services bento, services list   | Home, Services              | `ServiceGrid` (restyle)                  | ServiceCard / ServiceDetail as children                                |
| Steps                           | Home                        | `ProcessStepList` (restyle)              | ProcessStep, Icon                                                      |
| Why us                          | About                       | `ReasonList` (restyle)                   | ReasonItem, Sticker (star)                                             |
| Section head                    | all                         | `SectionLayout` (restyle where not done) | Container, Eyebrow, Heading                                            |
| Page head, letter tiles         | Work, Services              | `TileHero` (new, replaces `TextHero`)    | Tile, Logo mark (bunny tile)                                           |
| Page head, outline display      | About, Contact              | `OutlineHero` (new)                      | OutlineDisplay; lede; optional row as children (ContactLine)           |
| About intro                     | About                       | `SplitSection` (new)                     | SectionLayout parts, Stage                                             |
| Next launch CTA                 | Home, Work, Services, About | `CallToAction` (rebuilt)                 | BrowserSlotCard                                                        |
| Contact sent                    | Contact                     | `Confirmation` (new)                     | NextStep, ActionRow, ActionGroup                                       |
| Error 404 / 500                 | errors                      | `StatusHero` (new)                       | Reel, ActionRow, ActionGroup, ContactLine                              |

Hero art (browser image, bunny) is composed by the caller as a part, not a prop. The builder picks part names within the compound rules.

### Deletions

Delete, with their /foundations showcases:

- Molecules: `TeamMember`, `TileGrid`, `Testimonial`.
- Organisms: `QuoteBlock`, `TextHero`, the old `CallToAction` band (its name is reused for the next launch section).
- Feature modules: `TestimonialsModule`, `ContactModule`, `CallToActionModule`; their `MODULE_TYPE` keys, `TModule` union members, `ModuleRenderer` cases and page definition factories (`home/modules/testimonials.ts`, `home/modules/contact.ts`, `work/modules/cta.ts`, `services/modules/cta.ts`). Home, Work and Services lose their closing section until the user wires the new `CallToAction`.
- Docs: drop references to deleted components in `docs/agents/atomic-design.md`, `features.md` and the others that name them.

`TextHeroModule` is repointed at `TileHero` (compile-only edit).

### /foundations

Showcase `Stage`, `Reel` and every organism with the board states. Reuse the existing showcase pattern.

### PR

One branch, conventional commits split by component, no co-author lines.

## Calls made without asking (check these)

- Names: `TileHero`, `OutlineHero`, `SplitSection`, `Confirmation`, `StatusHero`.
- Next launch reuses the `CallToAction` name, rebuilt on `BrowserSlotCard`, since it's the site's call to action.
- `TileHero` replaces `TextHero` rather than adding a layout to it, since the tiles change the structure.
- Bunny is the `Logo` `mark` layout. If the board's bunny differs, add it as an icon.
- Contact sent is in scope: it has no form parts.
- v1 tokens stay; removing them is separate.

## Left to the builder

- Exact values (padding, radius, rotation, type role, colours per section) from board markup: `read_file` on canvas `dabb42b3`.
- Compound part names and which parts each organism exposes.
- How `TileHero` turns its word into tiles and where the bunny tile sits.
- `StatusHero` font size from the board (`min(100cqw / 2.9, 340px)` for three reels), as a utility.
- Order of work and commit grouping.
