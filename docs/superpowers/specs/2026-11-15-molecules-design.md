# Molecules

Date: 2026-11-15

## Goal

Build the molecule layer from the "Pixelhop neo brutalism ideas" canvas (https://claude.ai/artifact/U1aHvG5GJgDdsit8VDUwtN), plus two atoms the molecules need and one Button option.

Source precedence is the same as the atoms round: Components board, then page boards, then the idea board.

Cards are molecules. The sections that lay cards out (services grid, featured work, team, testimonials) are organisms and come in a later round.

## Out of scope

- Form atoms and form molecules (field, choice group). Done separately.
- `DetailList` (Contact page `dl`). It is an atom and comes with the Contact work.
- Organisms: header, mobile menu, footer, CTA band, service detail article, hero, every section that lays out cards.
- The arrow between process steps and the dividers between reason rows. Both are layout between siblings, so the organism draws them.

## Rules

From [Atomic design](../../agents/atomic-design.md), [Coding standards](../../agents/coding-standards.md) and [Class recipe](../../agents/class-recipe.md):

- Each molecule lives in `src/components/_molecules/<Name>/` with `<Name>.tsx`, `<Name>.variants.ts` (exporting `T<Name>Variants`) and `index.ts`. Import with `@molecules/<Name>`.
- Molecules import atoms only. No molecule imports another molecule.
- Every recipe has a `variant` with `primary` in `defaultVariants`. Option names come from the variant naming table.
- No `className` prop. Native props through `TWithoutClassName<…>` or `TPolymorphicProps`.
- Internal spacing only. No margin, positioning or layout width. Size with padding.
- All copy comes in through props or `children`, including link text ("Learn more", "View project"), sticker text and accessible labels.
- Card headings render `h3` with Heading `size="h3"`, as on every board. Promote to an `as` prop only if a page needs another level.

### Agreed deviation

`SiteLogo` is an atom that imports the `Logo` atom. This breaks "atoms import no components". The user accepted it on 2026-11-15 so the home link lives at the atom level. Record it in `docs/agents/atomic-design.md` as the one named exception.

## Atom changes

Build these first.

| #   | Atom             | Change                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A1  | `Card` (new)     | Surface for every card. Polymorphic, default `div` (`a`, next/link `Link`, `figure`, `article`). `variant`: primary (`border-ink bg-surface`). `size`: md (`shadow-md`), lg (`shadow-lg`). `isInteractive`: hover moves up-left 2px and the shadow grows to `shadow-lg`, 120ms, as the board's `.px-card`. Base: `border-3`, flex column. `hasPadding` (default `true`): padding scales with `size` through compound variants, md `p-space-m`, lg `p-space-l` (check against the Testimonial board). Only ProjectCard passes `hasPadding={false}`: its Ink screenshot panel runs to the card edges, so it pads its two panels itself. |
| A2  | `SiteLogo` (new) | Home link. next/link `Link` with `href` (default `/`) and a required `label` used as `aria-label` (e.g. "Pixelhop home"). Renders `<Logo label="" />` inside, passing `variant` (primary, onInk) and `layout` (full, mark) through. Used by header, mobile menu and footer.                                                                                                                                                                                                                                                                                                                                                           |
| A3  | `Button`         | No change. `min-w-24` stays in `base`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |

## Molecules

| #   | Molecule       | Built from                                                  | Where it sits                                |
| --- | -------------- | ----------------------------------------------------------- | -------------------------------------------- |
| 1   | `IconButton`   | native `button` + Icon                                      | Mobile header menu toggle, mobile menu close |
| 2   | `NavList`      | NavLink list                                                | Header nav (desktop), mobile menu            |
| 3   | `HeadingGroup` | Eyebrow + Heading + intro                                   | Every section heading and page hero          |
| 4   | `LinkGroup`    | Label + TextLinks                                           | Footer Pages, Contact, Follow columns        |
| 5   | `ReasonItem`   | Tile + Icon + Heading + text                                | Why Pixelhop (Home, About)                   |
| 6   | `ProcessStep`  | Tile + Heading + text                                       | How we work (Home, Services)                 |
| 7   | `ServiceCard`  | Card + Tag + Heading + text                                 | Services grid (Home)                         |
| 8   | `ProjectCard`  | Card + BrowserFrame + Sticker + Tag + Heading + Tile + Icon | Featured work (Home), Work page              |
| 9   | `Testimonial`  | Card + Sticker + Icon + blockquote                          | Testimonials (Home)                          |
| 10  | `TeamMember`   | Photo frame + Heading + role                                | Team (About)                                 |

### 1. IconButton

- Not built on Button. The board's menu button is a different control: 48px square, 3px Ink border, Paper fill, no shadow, no press movement. It renders a native `button` (`type="button"`) with its own recipe and an Icon (22px on the board).
- Props: native button props minus `children`, plus `icon` (Icon name) and required `label`.
- `label` becomes `aria-label`; the Icon stays `aria-hidden`.
- `variant`: primary (`border-ink bg-surface`). Hover: `bg-primary`, as NavLink.
- Not polymorphic. The menu toggle passes `aria-expanded` and `aria-controls` through `...rest`.

### 2. NavList

- Renders `<nav aria-label>` around a `ul` of `li > NavLink`. `label` is a required prop ("Main").
- The mobile menu organism is a dialog that holds SiteLogo, the close IconButton, this NavList and the CTA. Only the links sit in the `nav`.
- Props: `label`, `items: { href: string; label: string; isCurrent?: boolean }[]`, `size` (md: row, lg: stacked).
- `size` maps to NavLink's `size`. `lg` draws the 3px Ink dividers between items (the NavLink spec says the parent draws them).
- Links render next/link `Link`.

### 3. HeadingGroup

- Renders `<hgroup>`: optional Eyebrow, Heading, optional intro `p` (`type-body-lg`).
- Props: `eyebrow?`, `title`, `intro?`, `headingAs` (`h1` | `h2`, default `h2`), `size` (Heading's `display` | `h2`).
- `variant`: primary, onInk (Eyebrow onInk, Paper text) for Ink sections.
- Page heroes: `headingAs="h1" size="display"`.
- The Services list heading, where the eyebrow is the `h2` itself, is not this molecule. That organism uses `<Eyebrow as="h2">`.

### 4. LinkGroup

- Polymorphic root, default `div`. The footer's Pages column passes `as="nav"` and `aria-label`.
- Props: `label` (rendered as a `p` with `type-label`, not a heading, so the footer adds nothing to the page outline), `items: { href: string; label: string }[]`.
- Renders a `ul` of TextLinks. Match the footer board for link style and gap.
- `variant`: primary only. The footer is Paper on every board.

### 5. ReasonItem

- Polymorphic, default `div`. The organism passes `as="li"` inside its `ol`.
- Props: `icon` (pixel icon names: `ai-native`, `fast-turnaround`, `direct-to-team`, `attention-to-detail`), `title`, `children` (the text).
- Row: icon Tile, then heading and text. No border (see Out of scope).

### 6. ProcessStep

- Polymorphic, default `div` (organism passes `li`).
- Props: `number` (string, e.g. "01"), `title`, `children` (summary), `detail?` (Services page's extra paragraph).
- Number renders `<Tile size="sm">` in the heading font, as on the Components board.
- No arrow (see Out of scope).

### 7. ServiceCard

- Card `size="md" isInteractive`, polymorphic so the organism passes next/link `Link` and `href`.
- Props: `tag`, `tagVariant` (Tag's colour options), `number`, `title`, `children` (description), `ctaLabel`.
- The whole card is the link, so `ctaLabel` and its arrow Icon render in a `span`, never a nested link. Hidden below `md`, as on the Home board.

### 8. ProjectCard

Compound, so the page uses next/image directly. See [Compound cards](#compound-cards).

```tsx
<ProjectCard
  as={Link}
  href="/work/speech-hoppy"
  layout="featured"
>
  <ProjectCard.Media>
    <Image
      src={speechHoppy}
      alt="Speech Hoppy home page"
      fill
      sizes="…"
    />
  </ProjectCard.Media>
  <ProjectCard.Body>
    <ProjectCard.Sticker>Launching soon</ProjectCard.Sticker>
    <ProjectCard.Tag>Web design</ProjectCard.Tag>
    <ProjectCard.Title>Speech Hoppy</ProjectCard.Title>
    <ProjectCard.Description>One line on the project</ProjectCard.Description>
    <ProjectCard.Meta>Launch: [date]</ProjectCard.Meta>
    <ProjectCard.Cta>View project</ProjectCard.Cta>
  </ProjectCard.Body>
</ProjectCard>
```

- Root: Card `size="lg" isInteractive hasPadding={false}`, polymorphic (next/link `Link`). `layout`: featured (media and body side by side, Home and the Work hero card), compact (the smaller "next project" tiles on the Work page).
- `Media`: the Ink panel and BrowserFrame. The screenshot area is `relative` with the board's 16 / 10 aspect ratio, so `<Image fill sizes>` works. Also accepts a fixed-size `<Image>`.
- `Body`: the text panel with its padding and the 3px Ink edge against the media.
- `Sticker`, `Tag`, `Title` (`h3`), `Description`, `Meta`: thin wrappers over the atoms. All optional except `Title`.
- `Cta`: text in a `span` (the whole card is the link) plus the arrow square, `<Tile>` + `<Icon name="arrow-up-right">`.

### 9. Testimonial

- Card `as="figure" size="lg"`, not interactive.
- Props: `children` (the quote, inside `blockquote`), `name`, `business`, `sticker?` ("Sample quote").
- Quote Icon `aria-hidden`.

### 10. TeamMember

Compound, so the page uses next/image directly. See [Compound cards](#compound-cards).

```tsx
<TeamMember as="li">
  <TeamMember.Photo>
    <Image
      src={sam}
      alt=""
      fill
      sizes="…"
    />
  </TeamMember.Photo>
  <TeamMember.Name>Sam</TeamMember.Name>
  <TeamMember.Role>Designer</TeamMember.Role>
</TeamMember>
```

- Root: polymorphic, default `div` (organism passes `li`).
- `Photo`: the frame, `bg-accent-green` with the board's 3px offset shadow, `relative` with a fixed aspect ratio so `<Image fill sizes>` works. No image atom is planned.
- `Name` (`h3`), `Role` (`p`).

### Compound cards

ProjectCard and TeamMember are the only compound molecules: they are the two that hold an image. The other cards stay prop based.

- Parts are attached as static properties (`ProjectCard.Media`) and also exported by name (`ProjectCardMedia`) from `index.ts`.
- No React context. Context doesn't run in Server Components, and these cards render on the server. Parts that change with the root's `layout` read it through CSS: the root sets `data-layout` and a named group (`group/project-card`), and part recipes use `group-data-[layout=compact]/project-card:` classes.
- Every part has its own recipe slot with a `primary` variant, and takes native props through `TWithoutClassName`.
- The root sets the order and layout with grid areas, so the card looks right whatever order the parts are written in.
- Alt text: decorative photos (the name sits next to them) take `alt=""`. Screenshots take a real description.

## Verification

Same as the atoms round:

- No tests or stories.
- `src/app/foundations/page.tsx` gets a section per new atom and molecule, after the existing ones, showing every variant, layout and state. Same pattern: `<section className="flex flex-col gap-space-m">` with a `type-label` `h2`.
- Before finishing: `pnpm typecheck`, `pnpm lint`, `pnpm test`, and a visual check of `/foundations` on the dev server.

## Left to the builder

- Exact padding and gaps, taken from the boards and converted to padding per the sizing rule.
- `IconButton` padding to reach the board's 48px, per the sizing rule.
- The `sizes` values in the foundations page examples, from the grid widths on the boards.
- LinkGroup link style, from the footer board.
