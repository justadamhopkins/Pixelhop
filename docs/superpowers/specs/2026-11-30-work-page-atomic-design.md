# Work page: atomic layer

Date: 2026-11-30
Design: [Work desktop](https://claude.ai/artifact/U1aHvG5GJgDdsit8VDUwtN#artboard-Work), [Work mobile](https://claude.ai/artifact/U1aHvG5GJgDdsit8VDUwtN#artboard-Work-mobile)

## Goal

Plan and build the atoms, molecules and organisms the `/work` page needs, so a later round can add the modules, page definition and route. The Home page is at MVP, and Work is the next page.

`/work` lists every case study in full on the page. There are no `/work/[slug]` pages for now. Speech Hoppy is the only project today.

## Out of scope

- Feature modules, the page definition, the template and `src/app/work/page.tsx`.
- Real case study copy (the board has placeholders).
- `SiteHeader`, `SiteFooter` and `CallToAction`, which already exist and need no changes. ("Next launch: yours." is the existing `CallToAction` with content.)

## The page, top to bottom

| #   | Section                                                                           | Built with                                   |
| --- | --------------------------------------------------------------------------------- | -------------------------------------------- |
| 1   | Text hero, pink: eyebrow, display `h1` with a paper highlight, intro on the right | **New** `TextHero` organism                  |
| 2   | Case study list, paper background: one card per project                           | Existing `ProjectList` + **new** `CaseStudy` |
| 3   | CTA, ink: "Next launch: yours." + button                                          | Existing `CallToAction`                      |

## Approaches

### Text hero

- **Chosen: a new `TextHero` organism.** Services, About and Contact open with the same intro, and only the background colour changes. One shared organism covers all four pages.
- Rejected: a `layout` option on `Hero`. `Hero` has a sticker label, tiles and actions, and the intro uses none of them, so `Hero` would gain props that are never used together.

### Case study card

- **Chosen (by Adam): A, a new `CaseStudy` molecule.** It's a compound like `ProjectCard`. It isn't a link and has no CTA. It adds a `Detail` part for "The brief" and "What we did".
- Rejected: B, a `caseStudy` layout on `ProjectCard`. One card would do two jobs (a link teaser and a full write-up), with parts that only make sense in one mode. That breaks "one job per molecule". Keeping them apart also leaves `ProjectCard` as the teaser for any future `/work/[slug]` pages.
- No new list organism. `ProjectList.Items` already renders `ul > li` with a gap and room for the card shadow.

## New organism: `TextHero`

`src/components/_organisms/TextHero/` with `TextHero.tsx`, `TextHero.variants.ts` and `index.ts`.

| Prop      | Details                                                                                                                    |
| --------- | -------------------------------------------------------------------------------------------------------------------------- |
| `eyebrow` | Optional `string`, rendered with `SectionLayout.Eyebrow`.                                                                  |
| `title`   | `ReactNode`, so the caller can pass `HighlightTitle`. Rendered with `SectionLayout.Title as="h1" size="display"`.          |
| `intro`   | Optional `string`, rendered with `SectionLayout.Intro`.                                                                    |
| `variant` | Forwarded to `SectionLayout` (`accentPink` for Work, `accentBlue` for Services, `onPrimary` for About). Default `primary`. |
| native    | `TWithoutClassName<Omit<ComponentPropsWithoutRef<'section'>, 'title'>>`, spread onto `SectionLayout` (`id`, `aria-label`). |

- Like `Hero` and `CallToAction`, it builds its own heading. It takes no `children`.
- Layout: a row that wraps and is aligned to the bottom (`flex flex-wrap items-end justify-between`). The eyebrow and title stack on the left (grow, basis ≈ 560px, `min-w-0`) and the intro sits on the right (basis ≈ 420px, no grow). On mobile the intro wraps below the title.
- Padding: the board uses 104px top and 96px bottom on desktop, 48px top and 56px bottom on mobile. Use the closest `SectionLayout` `size`. If none is close enough, add a new `size` option rather than overriding padding.
- The recipe holds layout slots only, with no `variant` axis. Colour comes from `SectionLayout`, and the `variant` prop is typed from `TSectionLayoutVariants` (without `onInk`), like `ProjectList` and the other `SectionLayout` organisms.

## New molecule: `CaseStudy`

`src/components/_molecules/CaseStudy/`. Its context goes in `CaseStudyProvider.tsx` (`'use client'`) and its parts in `components/`, the same pattern as `ProjectCard`.

**Root.** Polymorphic, default `div`. It renders `Card` with `size="lg"`, `isFullBleed`, and `isInteractive` off (no hover lift), wrapping an `article`. Flex row that wraps, as on the board: media `grow-17 basis-130` (520px), body `grow-10 basis-90` (360px), a 1.7 : 1 split, so it stacks when the card is narrower than about 880px. (Changed from a `md` grid during the build: the grid let long titles overflow.)

**Recipe** (`sva`) axes:

- `variant`: the media panel colour, with `primary` (ink, the same as `ProjectCard` primary) and `accentPink` (the board). Body colours repeat in both options.
- No `layout` for now. Add one when a second layout is designed.

| Part                    | Details                                                                                                                                                                                                                                                     |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CaseStudy.Media`       | Coloured panel, padded `p-space-m md:p-space-l`, holding `BrowserFrame hasUrlBar` with an ink `shadow-lg`. The screen area is `relative aspect-16/10`, so `<Image fill sizes>` works. `children` is the image.                                              |
| `CaseStudy.Sticker`     | The `Sticker` atom, positioned absolutely top-left over the card (as in `ProjectCard.Sticker`). The caller sets its variant (yellow `primary` on the board).                                                                                                |
| `CaseStudy.Body`        | The right column: its left and top edges are a 3px ink `box-shadow` that sits on the card border (as on the board), so the edge is right whether stacked or side by side. Padded, flex column, `gap-space-l`, `wrap-anywhere` so long words never overflow. |
| `CaseStudy.Content`     | The top group: flex column, `items-start`, `gap-space-s`.                                                                                                                                                                                                   |
| `CaseStudy.Tag`         | The `Tag` atom, re-exported (as in `ProjectCard.Tag`).                                                                                                                                                                                                      |
| `CaseStudy.Title`       | `Heading`, `size="h2"`, `headingAs` `'h2' \| 'h3'`, default `h2` (on `/work` it is the section's heading).                                                                                                                                                  |
| `CaseStudy.Description` | `p`, `type-body-lg`.                                                                                                                                                                                                                                        |
| `CaseStudy.Detail`      | One labelled block: `title: string` rendered as `Heading as="h3" size="h3"`, `children` as `type-body` text. `border-t-3 pt-space-s`, flex column, `gap-space-2xs`. Used once per block ("The brief", "What we did").                                       |

- Atoms only: `Card`, `BrowserFrame`, `Heading`, `Tag`, `Sticker`. No molecule imports.
- `/foundations` examples (the repo has no component stories): one project with both details, long title, no sticker, a single detail, and `primary` vs `accentPink`.

## Changes to existing code

- None to `ProjectList`, `ProjectCard`, `Hero` or `CallToAction`.
- `docs/agents/features.md`: "Exactly one `h1` per page, from the Hero" becomes "from `Hero` or `TextHero`".
- `docs/agents/atomic-design.md`: add `TextHero` to the line "Hero and CallToAction build their own heading", and add `CaseStudy` to the compound list next to `ProjectList` and `QuoteBlock`.

## For the module round (noted, not built now)

- A `TextHeroModule` (`eyebrow`, `title`, `highlight`, `intro`) passes `HighlightTitle` with the paper highlight. Check whether `HighlightTitle` can choose the `Highlight` `secondary` option; on pink it must be paper, not yellow.
- A `CaseStudiesModule` uses `ProjectList` (paper, no header) and `ProjectList.Items` to render a `CaseStudy` per project, with `variant="accentPink"`.
- `CallToAction` with "Next launch:" + "yours." and the Start your project button.

## Left to the builder

- The exact `SectionLayout` `size` for `TextHero`.
- Fluid basis values that match the board (560 / 420px) with the existing spacing scale.
- Whether `CaseStudy.Media` shares any helper with `ProjectCard.Media`. Default: no, keep them separate.

## Checks

`pnpm typecheck`, `pnpm lint` and a browser check of `/foundations` at 390px and 1440px against the board. No test files.
