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
- No compound molecules. Coding standards: one component with props by default, compound only when parts share state and the consumer controls their order. No molecule here meets that.
- Images come in as `children`, so the page uses next/image directly (`<Image fill sizes>`). The molecule owns the frame around it.
- No molecule renders an `li`. A list item belongs to the list, so the organism renders `ul`/`ol` > `li` and puts the molecule inside. The `li` is the grid item, and draws any dividers between items.

### Agreed deviation

`SiteLogo` is an atom that imports the `Logo` atom. This breaks "atoms import no components". The user accepted it on 2026-11-15 so the home link lives at the atom level. Record it in `docs/agents/atomic-design.md` as the one named exception.

## Atom changes

Build these first.

| #   | Atom             | Change                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| --- | ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A1  | `Card` (new)     | Surface for every card. Polymorphic, default `div` (`a`, next/link `Link`, `figure`, `article`). `variant`: primary (`border-ink bg-surface`). `size`: md (`shadow-md`), lg (`shadow-lg`). `isInteractive`: hover moves up-left 2px and the shadow grows to `shadow-lg`, 120ms, as the board's `.px-card`. Base: `border-3`, flex column. `hasPadding` (default `true`): padding scales with `size` through compound variants, md `p-space-m`, lg `p-space-l` (check against the Testimonial board). ProjectCard and TeamMember pass `hasPadding={false}`: their image panel runs to the card edges, so they pad their text panel themselves. |
| A2  | `SiteLogo` (new) | Home link. next/link `Link` with `href` (default `/`) and a required `label` used as `aria-label` (e.g. "Pixelhop home"). Renders `<Logo label="" />` inside, passing `variant` (primary, onInk) and `layout` (full, mark) through. Used by header, mobile menu and footer.                                                                                                                                                                                                                                                                                                                                                                   |
| A3  | `Button`         | No change. `min-w-24` stays in `base`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |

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
| 10  | `TeamMember`   | Card + photo frame + Heading + role                         | Team (About)                                 |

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

- Not polymorphic. Renders a `div`; the organism wraps each one in an `li` inside its `ol`.
- Props: `icon` (pixel icon names: `ai-native`, `fast-turnaround`, `direct-to-team`, `attention-to-detail`), `title`, `children` (the text).
- Row: icon Tile, then heading and text. No border: the organism's `li` draws the divider.

### 6. ProcessStep

- Not polymorphic. Renders a `div`; the organism wraps each one in an `li`.
- Props: `number` (string, e.g. "01"), `title`, `children` (summary), `detail?` (Services page's extra paragraph).
- Number renders `<Tile size="sm">` in the heading font, as on the Components board.
- No arrow (see Out of scope).

### 7. ServiceCard

- Card `size="md" isInteractive`, polymorphic so the organism passes next/link `Link` and `href`.
- Props: `tag`, `tagVariant` (Tag's colour options), `number`, `title`, `children` (description), `ctaLabel`.
- The whole card is the link, so `ctaLabel` and its arrow Icon render in a `span`, never a nested link. Hidden below `md`, as on the Home board.

### 8. ProjectCard

```tsx
<ProjectCard
  as={Link}
  href="/work/speech-hoppy"
  layout="featured"
  tag="Web design"
  title="Speech Hoppy"
  description="One line on the project"
  meta="Launch: [date]"
  sticker="Launching soon"
  ctaLabel="View project"
>
  <Image
    src={speechHoppy}
    alt="Speech Hoppy home page"
    fill
    sizes="…"
  />
</ProjectCard>
```

- Card `size="lg" isInteractive hasPadding={false}`, polymorphic (next/link `Link`).
- Props: `tag`, `title`, `description?`, `meta?`, `sticker?`, `ctaLabel`. `children` is the screenshot.
- `layout`: featured (media and text side by side, Home and the Work hero card), compact (the smaller "next project" tiles on the Work page).
- Media panel: Ink, padded, holding BrowserFrame. The screenshot area is `relative` with the board's 16 / 10 aspect ratio, so `<Image fill sizes>` works. A fixed-size `<Image>` also works.
- Text panel: its own padding and the 3px Ink edge against the media.
- `ctaLabel` renders in a `span` (the whole card is the link) next to the arrow square, `<Tile>` + `<Icon name="arrow-up-right">`.
- Screenshots take real alt text.

### 9. Testimonial

- Card `as="figure" size="lg"`, not interactive.
- Props: `children` (the quote, inside `blockquote`), `name`, `business`, `sticker?` ("Sample quote").
- Quote Icon `aria-hidden`.

### 10. TeamMember

```tsx
// TeamMember.variants.ts
export const teamMemberVariants = sva({
  slots: ['photo', 'body', 'role'],
  base: {
    photo: 'relative aspect-4/5 overflow-hidden',
    body: 'flex flex-col justify-center gap-1.5 px-5.5 py-5',
    role: 'type-body font-medium',
  },
  variants: {
    variant: {
      primary: {
        photo:
          'bg-accent-green shadow-[0_3px_0_var(--color-ink),3px_0_0_var(--color-ink)]',
        role: 'text-ink',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

// TeamMember.tsx
export interface ITeamMemberProps
  extends
    TTeamMemberVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'div'>> {
  name: string;
  role: string;
}

/** Team card. `children` is the photo, usually `<Image fill sizes>`. */
export const TeamMember = ({
  name,
  role,
  variant,
  children,
  ...rest
}: ITeamMemberProps) => {
  const classes = teamMemberVariants({ variant });

  return (
    <Card
      size="lg"
      hasPadding={false}
      {...rest}
    >
      <div className={classes.photo}>{children}</div>
      <div className={classes.body}>
        <Heading
          as="h3"
          size="h3"
        >
          {name}
        </Heading>
        <p className={classes.role}>{role}</p>
      </div>
    </Card>
  );
};

// About team organism
<ul className="grid gap-space-l …">
  {team.map(member => (
    <li key={member.name}>
      <TeamMember
        name={member.name}
        role={member.role}
      >
        <Image
          src={member.photo}
          alt=""
          fill
          sizes="(min-width: 48rem) 33vw, 100vw"
        />
      </TeamMember>
    </li>
  ))}
</ul>;
```

- Not polymorphic. Card `size="lg" hasPadding={false}`, as on the About board.
- Photo frame: `bg-accent-green` with the board's 3px offset shadow, `relative` with a fixed aspect ratio so `<Image fill sizes>` works. No image atom is planned.
- Photos take `alt=""`: the name sits next to them.
- The board switches the card between stacked and side by side (`teamDir`). The builder settles the breakpoint from the board.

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
