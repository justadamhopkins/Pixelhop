import { BrowserFrame } from '@atoms/BrowserFrame';
import { Button } from '@atoms/Button';
import { Eyebrow } from '@atoms/Eyebrow';
import { Heading } from '@atoms/Heading';
import { Highlight } from '@atoms/Highlight';
import { Icon, type TIconName } from '@atoms/Icon';
import { Logo } from '@atoms/Logo';
import { NavLink } from '@atoms/NavLink';
import { Sticker } from '@atoms/Sticker';
import { Tag } from '@atoms/Tag';
import { TextLink } from '@atoms/TextLink';
import { Tile } from '@atoms/Tile';
import Link from 'next/link';

const COLOURS = [
  { name: 'surface', palette: 'paper', className: 'bg-surface' },
  { name: 'ink', palette: 'ink', className: 'bg-ink' },
  { name: 'on-ink', palette: 'paper', className: 'bg-on-ink' },
  { name: 'primary', palette: 'yellow', className: 'bg-primary' },
  { name: 'on-primary', palette: 'ink', className: 'bg-on-primary' },
  { name: 'accent-pink', palette: 'pink', className: 'bg-accent-pink' },
  { name: 'accent-blue', palette: 'blue', className: 'bg-accent-blue' },
  { name: 'accent-green', palette: 'green', className: 'bg-accent-green' },
  { name: 'focus', palette: 'blue', className: 'bg-focus' },
  { name: 'selection', palette: 'yellow', className: 'bg-selection' },
  { name: 'on-selection', palette: 'ink', className: 'bg-on-selection' },
  { name: 'placeholder', palette: '60% ink', className: 'bg-placeholder' },
];

const TYPE = [
  { name: 'type-display', className: 'type-display', sample: 'Display' },
  { name: 'type-h2', className: 'type-h2', sample: 'Heading 2' },
  { name: 'type-h3', className: 'type-h3', sample: 'Heading 3' },
  {
    name: 'type-body-lg',
    className: 'type-body-lg',
    sample: 'Body large for intros',
  },
  {
    name: 'type-body',
    className: 'type-body',
    sample: 'Body for everything else',
  },
  { name: 'type-small', className: 'type-small', sample: 'Small text' },
  { name: 'type-label', className: 'type-label', sample: '01 Section label' },
  { name: 'type-tag', className: 'type-tag', sample: 'Tag' },
];

const SPACING = [
  { name: '3xs', className: 'w-space-3xs' },
  { name: '2xs', className: 'w-space-2xs' },
  { name: 'xs', className: 'w-space-xs' },
  { name: 's', className: 'w-space-s' },
  { name: 'm', className: 'w-space-m' },
  { name: 'l', className: 'w-space-l' },
  { name: 'xl', className: 'w-space-xl' },
  { name: '2xl', className: 'w-space-2xl' },
  { name: '3xl', className: 'w-space-3xl' },
  { name: '2xl-3xl', className: 'w-space-2xl-3xl' },
  { name: 's-xl', className: 'w-space-s-xl' },
];

const SHADOWS = [
  { name: 'shadow-xs', className: 'shadow-xs' },
  { name: 'shadow-sm', className: 'shadow-sm' },
  { name: 'shadow-md', className: 'shadow-md' },
  { name: 'shadow-lg', className: 'shadow-lg' },
];

const ICON_NAMES: TIconName[] = [
  'arrow-right',
  'arrow-up-right',
  'menu',
  'close',
  'ai-native',
  'fast-turnaround',
  'direct-to-team',
  'attention-to-detail',
  'quote',
  'process-arrow',
];

const FoundationsPage = () => {
  return (
    <div className="max-w-content gap-space-2xl-3xl px-space-s-xl py-space-2xl-3xl mx-auto flex flex-col">
      <section className="gap-space-m flex flex-col">
        <h2 className="type-label">Colour</h2>
        <ul className="gap-space-s grid grid-cols-2 md:grid-cols-4">
          {COLOURS.map(({ name, palette, className }) => (
            <li
              key={name}
              className="border-ink border-3"
            >
              <div className={`border-ink h-20 border-b-3 ${className}`} />
              <p className="type-small p-space-2xs flex flex-col">
                <code>{name}</code>
                <span>{palette}</span>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="gap-space-m flex flex-col">
        <h2 className="type-label">Type</h2>
        <ul className="flex flex-col">
          {TYPE.map(({ name, className, sample }) => (
            <li
              key={name}
              className="gap-space-s border-ink py-space-xs flex flex-wrap items-baseline justify-between border-b-3"
            >
              <span className={className}>{sample}</span>
              <code className="type-small">{name}</code>
            </li>
          ))}
        </ul>
      </section>

      <section className="gap-space-m flex flex-col">
        <h2 className="type-label">Spacing</h2>
        <ul className="gap-space-2xs flex flex-col">
          {SPACING.map(({ name, className }) => (
            <li
              key={name}
              className="gap-space-s flex items-center"
            >
              <code className="type-small w-20">{name}</code>
              <div
                className={`border-ink bg-primary h-4 border-3 ${className}`}
              />
            </li>
          ))}
        </ul>
      </section>

      <section className="gap-space-m flex flex-col">
        <h2 className="type-label">Edges and shadows</h2>
        <ul className="gap-space-l grid grid-cols-1 sm:grid-cols-3">
          {SHADOWS.map(({ name, className }) => (
            <li
              key={name}
              className={`type-small border-ink bg-surface p-space-m border-3 ${className}`}
            >
              {name}
            </li>
          ))}
        </ul>
        <div className="border-ink bg-ink p-space-m text-on-ink shadow-primary gap-space-xs flex flex-col border-3 shadow-md">
          <h3 className="type-h3">Heading on ink</h3>
          <p>
            Text on ink with an <a href="/">inline link</a>.
          </p>
        </div>
      </section>

      <section className="gap-space-m flex flex-col">
        <h2 className="type-label">Motion</h2>
        <p>
          Transitions run at 120ms and are instant when reduced motion is
          requested. Buttons slide into their shadow, cards lift 2px.
        </p>
        <div className="gap-space-l flex flex-wrap items-center">
          <Button>Try me</Button>
          <a
            href="/"
            className="type-small border-ink bg-surface p-space-m border-3 no-underline shadow-md transition hover:-translate-y-0.5"
          >
            Card lifts 2px
          </a>
        </div>
        <div className="bg-ink p-space-l gap-space-l flex flex-wrap items-center">
          <Button variant="on-ink">Button on ink</Button>
        </div>
      </section>

      <section className="gap-space-m flex flex-col">
        <h2 className="type-label">Elements</h2>
        <p>
          Body copy with an <a href="/">inline link</a>.
        </p>
        <input
          type="text"
          placeholder="Placeholder text"
          className="type-body border-ink bg-surface px-space-s py-space-xs border-3 shadow-sm"
        />
      </section>

      <section className="gap-space-m flex flex-col">
        <h2 className="type-label">Icon</h2>
        <ul className="gap-space-m flex flex-wrap items-center">
          {ICON_NAMES.map(name => (
            <li
              key={name}
              className="gap-space-xs flex flex-col items-start"
            >
              <Icon name={name} />
              <code className="type-small">{name}</code>
            </li>
          ))}
        </ul>
        <div className="gap-space-m flex flex-wrap items-end">
          <Icon
            name="arrow-right"
            size="sm"
          />
          <Icon
            name="arrow-right"
            size="md"
          />
          <Icon
            name="arrow-right"
            size="lg"
          />
          <Icon
            name="arrow-right"
            size="xl"
          />
          <Icon
            name="quote"
            size="lg"
            label="Quote"
          />
        </div>
      </section>

      <section className="gap-space-m flex flex-col">
        <h2 className="type-label">Tile</h2>
        <div className="gap-space-m flex flex-wrap items-center">
          <Tile size="sm" />
          <Tile size="md" />
          <Tile size="lg" />
          <Tile
            variant="paper"
            size="sm"
          />
          <Tile
            variant="paper"
            size="md"
          />
          <Tile
            variant="paper"
            size="lg"
          />
          <Tile hasShadow />
          <Tile hasShadow>
            <Icon
              name="ai-native"
              size="lg"
            />
          </Tile>
        </div>
      </section>

      <section className="gap-space-m flex flex-col">
        <h2 className="type-label">Button</h2>
        <div className="gap-space-m flex flex-wrap items-center">
          <Button>Primary lg</Button>
          <Button size="md">Primary md</Button>
          <Button variant="secondary">Secondary lg</Button>
          <Button
            variant="secondary"
            size="md"
          >
            Secondary md
          </Button>
          <Button disabled>Disabled</Button>
          <Button>
            With icon
            <Icon
              name="arrow-right"
              size="sm"
            />
          </Button>
          <Button
            as={Link}
            href="/"
          >
            As Link
          </Button>
          <Button
            as="a"
            href="/"
          >
            As anchor
          </Button>
        </div>
        <div className="bg-ink p-space-l gap-space-l flex flex-wrap items-center">
          <Button variant="on-ink">On ink lg</Button>
          <Button
            variant="on-ink"
            size="md"
          >
            On ink md
          </Button>
        </div>
      </section>

      <section className="gap-space-m flex flex-col">
        <h2 className="type-label">Text link</h2>
        <div className="gap-space-m flex flex-wrap items-center">
          <TextLink href="/">Plain link</TextLink>
          <TextLink href="/">
            With icon
            <Icon
              name="arrow-right"
              size="sm"
            />
          </TextLink>
          <TextLink
            as={Link}
            href="/"
          >
            As Link
          </TextLink>
        </div>
      </section>

      <section className="gap-space-m flex flex-col">
        <h2 className="type-label">Nav link</h2>
        <nav className="gap-space-xs flex flex-wrap items-center">
          <NavLink
            href="/"
            isCurrent
          >
            Work
          </NavLink>
          <NavLink href="/">Services</NavLink>
          <NavLink href="/">About</NavLink>
          <NavLink href="/">Contact</NavLink>
        </nav>
        <nav className="divide-ink flex max-w-[20rem] flex-col divide-y-3">
          <NavLink
            href="/"
            variant="large"
          >
            Work
          </NavLink>
          <NavLink
            href="/"
            variant="large"
          >
            Services
          </NavLink>
          <NavLink
            href="/"
            variant="large"
          >
            About
          </NavLink>
          <NavLink
            href="/"
            variant="large"
          >
            Contact
          </NavLink>
        </nav>
        <nav>
          <NavLink
            as={Link}
            href="/"
          >
            As Link
          </NavLink>
        </nav>
      </section>

      <section className="gap-space-m flex flex-col">
        <h2 className="type-label">Eyebrow</h2>
        <div className="gap-space-m flex flex-wrap items-center">
          <Eyebrow>02 Services</Eyebrow>
          <Eyebrow as="h2">02 Services</Eyebrow>
        </div>
        <div className="bg-ink p-space-l">
          <Eyebrow variant="on-ink">02 Services</Eyebrow>
        </div>
      </section>

      <section className="gap-space-m flex flex-col">
        <h2 className="type-label">Heading</h2>
        <Heading variant="display">Display</Heading>
        <Heading>Heading 2</Heading>
        <Heading variant="h3">Heading 3</Heading>
        <Heading
          as="h1"
          variant="h3"
        >
          h1 with the h3 look
        </Heading>
      </section>

      <section className="gap-space-m flex flex-col">
        <h2 className="type-label">Highlight</h2>
        <Heading variant="display">
          Your first proper website. <Highlight>Fast.</Highlight>
        </Heading>
        <div className="bg-accent-blue p-space-l">
          <Heading variant="display">
            Your first proper website.{' '}
            <Highlight variant="paper">Fast.</Highlight>
          </Heading>
        </div>
        <div className="bg-ink p-space-l text-surface">
          <Heading variant="display">
            Your first proper website. <Highlight>Fast.</Highlight>
          </Heading>
        </div>
        <div className="max-w-[20rem]">
          <Heading variant="display">
            Your first <Highlight>proper website.</Highlight>
          </Heading>
        </div>
      </section>

      <section className="gap-space-m flex flex-col">
        <h2 className="type-label">Tag</h2>
        <div className="gap-space-m flex flex-wrap items-center">
          <Tag>Primary</Tag>
          <Tag variant="green">Green</Tag>
          <Tag variant="blue">Blue</Tag>
          <Tag variant="pink">Pink</Tag>
        </div>
        <ul className="flex flex-wrap gap-2.5">
          <Tag as="li">Branding</Tag>
          <Tag
            as="li"
            variant="green"
          >
            Web design
          </Tag>
          <Tag
            as="li"
            variant="blue"
          >
            Next.js
          </Tag>
        </ul>
      </section>

      <section className="gap-space-m flex flex-col">
        <h2 className="type-label">Sticker</h2>
        <div className="gap-space-l p-space-s flex flex-wrap items-center">
          <Sticker>Launching soon</Sticker>
          <Sticker
            variant="pink"
            tilt="right"
          >
            Sample quote
          </Sticker>
          <Sticker
            variant="paper"
            case="sentence"
          >
            Fast turnaround: chat to launch
          </Sticker>
        </div>
      </section>

      <section className="gap-space-m flex flex-col">
        <h2 className="type-label">Logo</h2>
        <div className="gap-space-l flex flex-wrap items-center">
          <Logo />
          <Logo variant="mark" />
          <Logo variant="wordmark" />
          <Logo label="Pixelhop" />
        </div>
        <div className="bg-ink p-space-l text-surface">
          <Logo tone="reversed" />
        </div>
      </section>

      <section className="gap-space-m flex flex-col">
        <h2 className="type-label">Browser frame</h2>
        <div className="bg-accent-blue p-5">
          <BrowserFrame>
            <p className="type-small p-space-m">[SCREENSHOT]</p>
          </BrowserFrame>
        </div>
      </section>

      <section className="gap-space-m flex flex-col">
        <h2 className="type-label">List</h2>
        <ul className="list-square max-w-[20rem]">
          <li>Short item</li>
          <li>Another item</li>
          <li>
            A much longer item that is long enough to wrap onto a second line so
            the square stays on the first
          </li>
        </ul>
      </section>
    </div>
  );
};

export default FoundationsPage;
