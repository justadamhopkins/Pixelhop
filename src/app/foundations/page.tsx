import { ActionGroup } from '@atoms/ActionGroup';
import { ActionRow } from '@atoms/ActionRow';
import { BrowserFrame } from '@atoms/BrowserFrame';
import { BrowserSlot } from '@atoms/BrowserSlot';
import { Button } from '@atoms/Button';
import { Card } from '@atoms/Card';
import { Container } from '@atoms/Container';
import { Divider } from '@atoms/Divider';
import { Eyebrow } from '@atoms/Eyebrow';
import { Heading } from '@atoms/Heading';
import { Highlight } from '@atoms/Highlight';
import { ICON_NAMES, Icon } from '@atoms/Icon';
import { ILLUSTRATION_NAMES, Illustration } from '@atoms/Illustration';
import { Logo } from '@atoms/Logo';
import { NavLink } from '@atoms/NavLink';
import { NumberBadge } from '@atoms/NumberBadge';
import { OutlineDisplay } from '@atoms/OutlineDisplay';
import { Placeholder } from '@atoms/Placeholder';
import { Reel } from '@atoms/Reel';
import { SiteLogo } from '@atoms/SiteLogo';
import { Stage } from '@atoms/Stage';
import { Sticker } from '@atoms/Sticker';
import { Tag } from '@atoms/Tag';
import { TextLink } from '@atoms/TextLink';
import { Tile } from '@atoms/Tile';
import { BrowserSlotCard } from '@molecules/BrowserSlotCard';
import { ContactLine } from '@molecules/ContactLine';
import { IconButton } from '@molecules/IconButton';
import { LinkGroup } from '@molecules/LinkGroup';
import { NavList } from '@molecules/NavList';
import { NavPill } from '@molecules/NavPill';
import { NextStep } from '@molecules/NextStep';
import { ProcessStep } from '@molecules/ProcessStep';
import { ReasonItem } from '@molecules/ReasonItem';
import { CallToAction } from '@organisms/CallToAction';
import { Confirmation } from '@organisms/Confirmation';
import { Hero } from '@organisms/Hero';
import { OutlineHero } from '@organisms/OutlineHero';
import { ProcessStepList } from '@organisms/ProcessStepList';
import { ReasonList } from '@organisms/ReasonList';
import { SectionLayout } from '@organisms/SectionLayout';
import { SplitSection } from '@organisms/SplitSection';
import { StatusHero } from '@organisms/StatusHero';
import { TileHero } from '@organisms/TileHero';
import { VisuallyHidden } from '@utilities/VisuallyHidden';
import Image from 'next/image';
import Link from 'next/link';

import { CaseStudyShowcase } from './CaseStudyShowcase';
import { DialogShowcase } from './DialogShowcase';
import { FormShowcase } from './FormShowcase';
import placeholder from './placeholder.svg';
import {
  ProjectCardShowcase,
  ProjectListShowcase,
} from './ProjectCardShowcase';
import { SectionLayoutShowcase } from './SectionLayoutShowcase';
import { ServiceCardShowcase } from './ServiceCardShowcase';
import { ServiceDetailShowcase } from './ServiceDetailShowcase';
import { ServiceGridShowcase } from './ServiceGridShowcase';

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

const NAV_ITEMS = [
  { href: '/#work', label: 'Work', isCurrent: true },
  { href: '/#services', label: 'Services' },
  { href: '/#about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
];

const REASONS = [
  {
    icon: 'ai-native',
    title: 'AI-native',
    text: 'We work with the latest AI tools and technology.',
  },
  {
    icon: 'fast-turnaround',
    title: 'Fast turnaround',
    text: 'From first chat to launch in weeks, not months.',
  },
  {
    icon: 'direct-to-team',
    title: 'Direct to the team',
    text: 'You talk to the people building your site.',
  },
  {
    icon: 'attention-to-detail',
    title: 'Attention to detail',
    text: 'Every pixel is placed on purpose.',
  },
] as const;

const ICON_SIZES = ['inherit', 'sm', 'md', 'lg', 'xl'] as const;

const FoundationsPage = () => {
  return (
    <>
      <div className="mx-auto flex max-w-content flex-col gap-space-2xl-3xl px-space-s-xl py-space-2xl-3xl">
        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Colour</h2>
          <ul className="grid grid-cols-2 gap-space-s md:grid-cols-4">
            {COLOURS.map(({ name, palette, className }) => (
              <li
                key={name}
                className="border-3 border-ink"
              >
                <div className={`h-20 border-b-3 border-ink ${className}`} />
                <p className="flex flex-col p-space-2xs type-small">
                  <code>{name}</code>
                  <span>{palette}</span>
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Type</h2>
          <ul className="flex flex-col">
            {TYPE.map(({ name, className, sample }) => (
              <li
                key={name}
                className="flex flex-wrap items-baseline justify-between gap-space-s border-b-3 border-ink py-space-xs"
              >
                <span className={className}>{sample}</span>
                <code className="type-small">{name}</code>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Spacing</h2>
          <ul className="flex flex-col gap-space-2xs">
            {SPACING.map(({ name, className }) => (
              <li
                key={name}
                className="flex items-center gap-space-s"
              >
                <code className="w-20 type-small">{name}</code>
                <div
                  className={`h-4 border-3 border-ink bg-primary ${className}`}
                />
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Edges and shadows</h2>
          <ul className="grid grid-cols-1 gap-space-l sm:grid-cols-3">
            {SHADOWS.map(({ name, className }) => (
              <li
                key={name}
                className={`border-3 border-ink bg-surface p-space-m type-small ${className}`}
              >
                {name}
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-space-xs border-3 border-ink bg-ink p-space-m text-on-ink shadow-md shadow-primary">
            <h3 className="type-h3">Heading on ink</h3>
            <p>
              Text on ink with an <a href="/">inline link</a>.
            </p>
          </div>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Motion</h2>
          <p>
            Transitions run at 120ms and are instant when reduced motion is
            requested. Buttons slide into their shadow, cards lift 2px.
          </p>
          <div className="flex flex-wrap items-center gap-space-l">
            <Button>Try me</Button>
            <a
              href="/"
              className="border-3 border-ink bg-surface p-space-m type-small shadow-md transition hover:-translate-y-0.5"
            >
              Card lifts 2px
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-space-l bg-ink p-space-l">
            <Button variant="secondaryOnInk">Button on ink</Button>
          </div>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Elements</h2>
          <p>
            Body copy with an <a href="/">inline link</a>.
          </p>
          <input
            type="text"
            placeholder="Placeholder text"
            className="border-3 border-ink bg-surface px-space-s py-space-xs type-body shadow-sm"
          />
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Icon</h2>
          <ul className="grid grid-cols-1 gap-space-m sm:grid-cols-2 lg:grid-cols-3">
            {ICON_NAMES.map(name => (
              <li
                key={name}
                className="flex flex-col gap-space-xs border-3 border-ink p-space-s"
              >
                <code className="type-small">{name}</code>
                <div className="flex flex-wrap items-end gap-space-s">
                  {ICON_SIZES.map(size => (
                    <Icon
                      key={size}
                      name={name}
                      size={size}
                    />
                  ))}
                </div>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-end gap-space-m bg-ink p-space-s text-surface">
            {ICON_NAMES.map(name => (
              <Icon
                key={name}
                name={name}
                size="lg"
              />
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Illustration</h2>
          <p>Fills its container. The parent sets the size.</p>
          <ul className="grid grid-cols-2 gap-space-m md:grid-cols-4">
            {ILLUSTRATION_NAMES.map(name => (
              <li
                key={name}
                className="flex flex-col gap-space-xs border-3 border-ink p-space-s"
              >
                <code className="type-small">{name}</code>
                <Illustration name={name} />
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Tile</h2>
          <p className="inline-flex divide-x-3 divide-retro-ink self-start overflow-hidden rounded-retro-card border-retro border-retro-ink">
            <VisuallyHidden>Our</VisuallyHidden>
            <Tile
              aria-hidden="true"
              letter="O"
            />
            <Tile
              aria-hidden="true"
              variant="secondary"
              letter="U"
            />
            <Tile
              aria-hidden="true"
              letter="R"
            />
            <Tile
              aria-hidden="true"
              variant="accentInk"
              letter="S"
            />
          </p>
          <div className="flex flex-wrap items-end gap-space-m">
            <Tile
              size="sm"
              letter="A"
            />
            <Tile
              size="md"
              letter="A"
            />
            <Tile
              size="lg"
              letter="A"
            />
          </div>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Placeholder</h2>
          <div className="grid gap-space-l sm:grid-cols-3">
            <Placeholder label="[Illustration: Pixelhop character]" />
            <div>
              <Placeholder
                layout="text"
                label="[What's included]"
              />
            </div>
            <Placeholder
              layout="image"
              label="[Studio photo]"
            />
          </div>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Stage</h2>
          <div className="grid gap-space-l sm:grid-cols-2">
            <Stage>
              <Placeholder label="[Art]" />
            </Stage>
            <Stage variant="accentBlue">
              <Placeholder label="[Art]" />
            </Stage>
            <Stage hasDots={true}>
              <Placeholder label="[Art]" />
            </Stage>
            <Stage
              variant="accentBlue"
              hasDots={true}
            >
              <Placeholder label="[Art]" />
            </Stage>
          </div>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Reel</h2>
          <div className="grid grid-cols-3 divide-x-3 divide-retro-ink self-start overflow-hidden rounded-retro-card border-retro border-retro-ink text-[8rem]">
            <Reel>
              <span>4</span>
            </Reel>
            <Reel variant="secondary">
              <span>0</span>
              <span>7</span>
              <span>4</span>
            </Reel>
            <Reel variant="accentBlue">
              <span>1</span>
              <span>2</span>
              <span>3</span>
              <span>5</span>
              <span>6</span>
              <span>7</span>
              <span>8</span>
              <Logo
                layout="mark"
                isDecorative={true}
              />
            </Reel>
          </div>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Number badge</h2>
          <div className="flex flex-wrap items-center gap-space-xs">
            <NumberBadge number="1" />
            <NumberBadge number="2" />
            <NumberBadge number="3" />
          </div>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Divider</h2>
          <Divider />
          <div className="bg-retro-ink p-space-l">
            <Divider variant="onInk" />
          </div>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Outline display</h2>
          <OutlineDisplay text="About us" />
          <div className="max-w-xs">
            <OutlineDisplay
              size="displayS"
              text="Supercalifragilistic"
            />
          </div>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Button</h2>
          <div className="flex flex-wrap items-center gap-space-m">
            <Button>
              Start your project
              <Icon
                name="arrow-right"
                size="inherit"
              />
            </Button>
            <Button variant="secondary">See our work</Button>
            <Button variant="accentInk">
              View project
              <Icon
                name="arrow-up-right"
                size="inherit"
              />
            </Button>
            <Button disabled={true}>Send enquiry</Button>
            <Button
              as={Link}
              href="/"
              variant="secondary"
            >
              As Link
            </Button>
          </div>
          <div className="flex flex-wrap items-end gap-space-m">
            <Button>Large</Button>
            <Button size="md">Medium</Button>
            <Button size="sm">Small</Button>
          </div>
          <div className="flex flex-wrap items-center gap-space-m bg-retro-primary p-space-l">
            <Button variant="onPrimary">Start your project</Button>
          </div>
          <div className="flex flex-wrap items-center gap-space-m bg-retro-ink p-space-l">
            <Button variant="secondaryOnInk">See our work</Button>
          </div>
          <p className="type-small">
            Action pairs: one filled button, then an outline button or a text
            link.
          </p>
          <div className="flex flex-wrap items-center gap-space-m">
            <Button>Start your project</Button>
            <Button variant="secondary">See our work</Button>
          </div>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Text link</h2>
          <div className="flex flex-wrap items-center gap-space-m">
            <TextLink href="mailto:hello@pixelhop.example">
              hello@pixelhop.example
            </TextLink>
            <TextLink href="/">
              With icon
              <Icon
                name="arrow-right"
                size="inherit"
              />
            </TextLink>
            <TextLink
              as={Link}
              href="/"
            >
              As Link
            </TextLink>
          </div>
          <div className="max-w-xs">
            <TextLink href="mailto:hello@averyveryverylongbusinessname.example">
              hello@averyveryverylongbusinessname.example
            </TextLink>
          </div>
          <div className="flex flex-wrap items-center gap-space-m bg-retro-ink p-space-l">
            <TextLink
              href="mailto:hello@pixelhop.example"
              variant="onInk"
            >
              hello@pixelhop.example
            </TextLink>
            <TextLink
              href="/"
              variant="onInk"
              size="sm"
            >
              Work
            </TextLink>
            <TextLink
              href="/"
              variant="onInk"
              size="sm"
            >
              About
            </TextLink>
          </div>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Nav link</h2>
          <nav className="flex flex-wrap items-center gap-space-l">
            <NavLink
              href="/"
              isCurrent={true}
            >
              Work
            </NavLink>
            <NavLink href="/">Services</NavLink>
            <NavLink href="/">About</NavLink>
            <NavLink
              as={Link}
              href="/"
            >
              As Link
            </NavLink>
          </nav>
          <nav className="max-w-sm overflow-hidden rounded-retro-panel border-retro border-retro-ink">
            <ul className="divide-y-3 divide-retro-ink">
              <li className="bg-retro-accent-yellow">
                <NavLink
                  href="/"
                  size="lg"
                  isCurrent={true}
                >
                  Work
                  <Icon
                    name="arrow-right"
                    size="inherit"
                  />
                </NavLink>
              </li>
              <li className="bg-retro-accent-pink">
                <NavLink
                  href="/"
                  size="lg"
                >
                  Services
                  <Icon
                    name="arrow-right"
                    size="inherit"
                  />
                </NavLink>
              </li>
              <li className="bg-retro-accent-green">
                <NavLink
                  href="/"
                  size="lg"
                >
                  About
                  <Icon
                    name="arrow-right"
                    size="inherit"
                  />
                </NavLink>
              </li>
            </ul>
          </nav>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Eyebrow</h2>
          <div className="flex flex-wrap items-center gap-space-m">
            <Eyebrow>02 Services</Eyebrow>
            <Eyebrow as="h2">02 Services</Eyebrow>
          </div>
          <div className="bg-ink p-space-l">
            <Eyebrow variant="onInk">02 Services</Eyebrow>
          </div>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Heading</h2>
          <Heading size="displayXl">Display XL</Heading>
          <Heading size="displayL">Display L</Heading>
          <Heading size="displayM">Display M</Heading>
          <Heading size="displayS">Display S</Heading>
          <Heading>Title L</Heading>
          <Heading size="titleM">Title M</Heading>
          <Heading size="titleS">Title S</Heading>
          <Heading
            as="h1"
            size="titleM"
          >
            h1 with the title M look
          </Heading>
          <div className="max-w-xs">
            <Heading size="displayM">
              Supercalifragilisticexpialidociousness
            </Heading>
          </div>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Highlight</h2>
          <Heading size="displayM">
            Built <Highlight>right.</Highlight>
          </Heading>
          <div className="bg-retro-accent-pink p-space-l">
            <Heading size="displayM">
              Your first proper website.{' '}
              <Highlight variant="secondary">Fast.</Highlight>
            </Heading>
          </div>
          <div className="max-w-xs">
            <Heading size="displayM">
              Your first <Highlight>proper website.</Highlight>
            </Heading>
          </div>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Tag</h2>
          <div className="flex flex-wrap items-center gap-space-m">
            <Tag>Primary</Tag>
            <Tag variant="accentGreen">Green</Tag>
            <Tag variant="accentBlue">Blue</Tag>
            <Tag variant="accentPink">Pink</Tag>
            <Tag variant="accentYellow">Yellow</Tag>
          </div>
          <ul className="flex flex-wrap gap-2.5">
            <Tag as="li">Branding</Tag>
            <Tag
              as="li"
              variant="accentGreen"
            >
              Web design
            </Tag>
            <Tag
              as="li"
              variant="accentBlue"
            >
              Next.js
            </Tag>
          </ul>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Sticker</h2>
          <div className="flex flex-wrap items-center gap-space-l p-space-s">
            <div className="w-32">
              <Sticker
                variant="accentBlue"
                layout="stamp"
                label="LAUNCHING SOON •"
              />
            </div>
            <div className="w-40">
              <Sticker
                variant="accentYellow"
                layout="ring"
                label="BUILT RIGHT • BUILT FAST •"
              />
            </div>
            <Sticker label="AI-native" />
            <Sticker
              variant="accentPink"
              label="Sample quote"
            />
          </div>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Logo</h2>
          <div className="flex flex-wrap items-center gap-space-l">
            <Logo />
            <Logo layout="mark" />
            <Logo layout="wordmark" />
            <Logo isDecorative={true} />
          </div>
          <div className="flex flex-wrap items-center gap-space-l bg-retro-ink p-space-l">
            <Logo variant="onInk" />
            <Logo
              variant="onInk"
              layout="wordmark"
            />
          </div>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Skip link</h2>
          <p>
            Press Tab on page load: the skip link shows top left as an ink pill
            with a cream ring.
          </p>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Browser frame</h2>
          <div className="grid gap-space-l p-space-s sm:grid-cols-2">
            <BrowserFrame>
              <Image
                src={placeholder}
                alt=""
                className="size-full object-cover"
              />
            </BrowserFrame>
            <BrowserSlot>Your site here</BrowserSlot>
          </div>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">List</h2>
          <ul className="list-square max-w-xs">
            <li>Short item</li>
            <li>Another item</li>
            <li>
              A much longer item that is long enough to wrap onto a second line
              so the square stays on the first
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Card</h2>
          <div className="grid grid-cols-1 gap-space-l md:grid-cols-2">
            <Card size="md">Medium card, padded.</Card>
            <Card size="lg">Large card, large padding.</Card>
            <Card size="bleed">
              <p className="p-space-xs">Bleed layout, the child pads itself.</p>
            </Card>
            <Card
              as={Link}
              href="/"
              hover="tilt"
            >
              Interactive card as a Link. Lifts 2px, shadow grows.
            </Card>
            <Card rotate="tilt">Tilted card, -0.3deg from sm up.</Card>
            <Card
              as="figure"
              size="lg"
            >
              <blockquote>Card as a figure.</blockquote>
              <figcaption>Caption</figcaption>
            </Card>
          </div>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Site logo</h2>
          <div className="flex flex-wrap items-center gap-space-l">
            <SiteLogo label="Pixelhop home" />
            <SiteLogo
              label="Pixelhop home"
              layout="mark"
            />
            <SiteLogo
              label="Pixelhop home"
              size="sm"
            />
            <SiteLogo
              label="Pixelhop home"
              size="md"
            />
            <SiteLogo
              label="Pixelhop home"
              size="lg"
            />
          </div>
          <div className="flex flex-wrap items-center gap-space-l bg-ink p-space-l">
            <SiteLogo
              label="Pixelhop home"
              variant="onInk"
            />
            <SiteLogo
              label="Pixelhop home"
              variant="onInk"
              layout="mark"
            />
          </div>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Action row and action group</h2>
          <ActionRow>
            <div className="grow basis-105 type-body-lg text-ink">
              <p>
                We design and build fast, proper websites for small businesses.
              </p>
            </div>
            <ActionGroup>
              <Button
                as={Link}
                href="/"
              >
                Start your project
                <Icon
                  name="arrow-right"
                  size="inherit"
                />
              </Button>
              <Button
                as={Link}
                href="/"
                variant="secondary"
              >
                See our work
              </Button>
            </ActionGroup>
          </ActionRow>
          <ActionRow>
            <div className="grow basis-105 type-body-lg text-ink">
              <p>
                We start with a short chat to understand your business, your
                customers and what you want your website to do. Then we design
                it, build it and launch it, keeping you in the loop at every
                step so there are no surprises when it goes live.
              </p>
            </div>
            <ActionGroup>
              <Button
                as={Link}
                href="/"
              >
                Start your project
              </Button>
            </ActionGroup>
          </ActionRow>
          <ActionRow>
            <div className="grow basis-105 type-body-lg text-ink">
              <p>Stacked action group.</p>
            </div>
            <ActionGroup layout="stack">
              <Button
                as={Link}
                href="/"
              >
                Start your project
              </Button>
              <Button
                as={Link}
                href="/"
                variant="secondary"
              >
                See our work
              </Button>
            </ActionGroup>
          </ActionRow>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Icon button</h2>
          <div className="flex flex-wrap items-center gap-space-m">
            <IconButton
              icon="menu"
              label="Open menu"
              aria-expanded={false}
            />
            <IconButton
              icon="close"
              label="Close menu"
            />
            <IconButton
              variant="secondary"
              size="lg"
              icon="arrow-right"
              label="Go to web design"
            />
          </div>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Nav list</h2>
          <NavList
            label="Main"
            items={NAV_ITEMS}
          />
          <div className="max-w-xs border-t-3 border-retro-ink">
            <NavList
              label="Mobile menu"
              size="lg"
              items={NAV_ITEMS}
            />
          </div>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Nav pill</h2>
          <p>
            Below 1024px the links and Contact hide and the menu button shows.
          </p>
          <NavPill>
            <NavPill.Logo>
              <SiteLogo label="Pixelhop home" />
            </NavPill.Logo>
            <NavPill.Links>
              <NavList
                label="Main"
                items={NAV_ITEMS.slice(0, 3)}
              />
            </NavPill.Links>
            <NavPill.Action>
              <Button
                as={Link}
                href="/#contact"
                size="sm"
                variant="secondary"
              >
                Contact
                <Icon
                  name="arrow-right"
                  size="inherit"
                />
              </Button>
            </NavPill.Action>
            <NavPill.Menu>
              <IconButton
                icon="menu"
                label="Open menu"
                aria-expanded={false}
              />
            </NavPill.Menu>
          </NavPill>
          <p className="type-small">Current page: Contact</p>
          <NavPill>
            <NavPill.Logo>
              <SiteLogo label="Pixelhop home" />
            </NavPill.Logo>
            <NavPill.Links>
              <NavList
                label="Main"
                items={NAV_ITEMS.slice(0, 3).map(item => ({
                  ...item,
                  isCurrent: false,
                }))}
              />
            </NavPill.Links>
            <NavPill.Action>
              <Button
                as={Link}
                href="/#contact"
                size="sm"
                variant="accentPink"
                aria-current="page"
              >
                Contact
                <Icon
                  name="arrow-right"
                  size="inherit"
                />
              </Button>
            </NavPill.Action>
            <NavPill.Menu>
              <IconButton
                icon="menu"
                label="Open menu"
                aria-expanded={false}
              />
            </NavPill.Menu>
          </NavPill>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Reason item</h2>
          <ul className="grid rounded-retro-panel border-retro border-retro-ink bg-retro-accent-green px-retro-xl pb-retro-2xs sm:grid-cols-2 sm:gap-x-retro-3xl">
            {REASONS.map(({ icon, title, text }) => (
              <li
                key={title}
                className="first:*:border-t-0 sm:nth-2:*:border-t-0"
              >
                <ReasonItem
                  icon={icon}
                  title={title}
                >
                  {text}
                </ReasonItem>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Browser slot card</h2>
          <BrowserSlotCard>
            <BrowserSlotCard.Content>
              <Heading
                as="h3"
                size="displayL"
              >
                Next launch: yours.
              </Heading>
              <Button
                as={Link}
                href="/contact"
                variant="accentInk"
              >
                Start your project
              </Button>
            </BrowserSlotCard.Content>
            <BrowserSlotCard.Stage>
              <BrowserSlot>Your site here</BrowserSlot>
            </BrowserSlotCard.Stage>
          </BrowserSlotCard>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Next step</h2>
          <ol className="divide-y-3 divide-retro-ink overflow-hidden rounded-retro-card border-retro border-retro-ink">
            <NextStep
              as="li"
              number="1"
              lead="Chat."
            >
              We have a chat about your business and what you need.
            </NextStep>
            <NextStep
              as="li"
              number="2"
              lead="Design."
            >
              We design your site and shape it with you.
            </NextStep>
          </ol>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Contact line</h2>
          <ContactLine>
            Email{' '}
            <TextLink
              as="a"
              href="mailto:averyveryverylongaddress.forthecontactline@pixelhop.example"
            >
              averyveryverylongaddress.forthecontactline@pixelhop.example
            </TextLink>
          </ContactLine>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Link group</h2>
          <div className="grid grid-cols-1 gap-space-l sm:grid-cols-2">
            <LinkGroup
              as="nav"
              aria-label="Footer"
              label="Pages"
              items={NAV_ITEMS}
            />
            <LinkGroup
              label="Contact"
              items={[
                {
                  href: 'mailto:hello@pixelhop.example',
                  label: 'hello@pixelhop.example',
                },
              ]}
            />
          </div>
          <div className="flex flex-col gap-retro-m rounded-retro-panel bg-retro-ink p-retro-l">
            <LinkGroup
              as="nav"
              aria-label="Footer on ink"
              variant="onInk"
              label="Pages"
              items={NAV_ITEMS}
            />
          </div>
        </section>

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Process step</h2>
          <ol className="divide-y-3 divide-retro-ink overflow-hidden rounded-retro-panel border-retro border-retro-ink">
            <li>
              <ProcessStep
                number="01"
                title="Chat"
                variant="accentYellow"
              >
                Tell us about your business and what you need.
              </ProcessStep>
            </li>
            <li>
              <ProcessStep title="Design">
                We design your site and shape it with you.
              </ProcessStep>
            </li>
            <li>
              <ProcessStep
                number="03"
                title="Supercalifragilistic"
                detail="More detail on this step"
              >
                We build it fast and keep you in the loop.
              </ProcessStep>
            </li>
            <li>
              <ProcessStep
                number="04"
                title="Launch"
                variant="accentInk"
                detail="Usually within a week."
              >
                Your new site goes live.
              </ProcessStep>
            </li>
          </ol>
        </section>

        <ServiceCardShowcase />

        <ProjectCardShowcase />

        <CaseStudyShowcase />

        <ServiceDetailShowcase />

        <DialogShowcase />

        <FormShowcase />

        <section className="flex flex-col gap-space-m">
          <h2 className="type-label">Container</h2>
          <div className="bg-ink py-space-s">
            <Container>
              <p className="border-3 border-dashed border-surface p-space-2xs type-small text-surface">
                content
              </p>
            </Container>
          </div>
          <div className="bg-ink py-space-s">
            <Container width="site">
              <p className="border-3 border-dashed border-surface p-space-2xs type-small text-surface">
                site
              </p>
            </Container>
          </div>
        </section>
      </div>

      <Container>
        <h2 className="type-label">Organisms</h2>
      </Container>

      <Container>
        <h3 className="py-space-m type-label">Section layout</h3>
      </Container>
      <SectionLayoutShowcase />

      <Container>
        <h3 className="py-space-m type-label">Hero</h3>
      </Container>
      <Hero
        title={
          <>
            Your first proper website. <Highlight>Built right.</Highlight>
          </>
        }
        intro="We design and build fast, proper websites for small businesses."
      >
        <Hero.Actions>
          <Button
            as={Link}
            href="/"
          >
            Start your project
            <Icon
              name="arrow-right"
              size="inherit"
            />
          </Button>
          <Button
            as={Link}
            href="/"
            variant="secondary"
          >
            See our work
          </Button>
        </Hero.Actions>
        <Hero.Art>
          <Hero.Frame>
            <BrowserFrame>
              <Placeholder
                layout="image"
                label="[Site preview]"
              />
            </BrowserFrame>
          </Hero.Frame>
          <Hero.Badge
            icon="sticker-ring"
            label="Built right, built fast"
          />
          <Hero.Sticker label="AI-native" />
        </Hero.Art>
      </Hero>
      <Hero
        title={
          <>
            Supercalifragilisticexpialidocious-websites{' '}
            <Highlight>built right.</Highlight>
          </>
        }
      >
        <Hero.Actions>
          <Button
            as={Link}
            href="/"
          >
            Start your project
          </Button>
        </Hero.Actions>
      </Hero>
      <Hero title="Only a title" />

      <Container>
        <h3 className="py-space-m type-label">Tile hero</h3>
      </Container>
      <TileHero
        variant="accentPink"
        word="Our work"
        intro="Websites for business owners launching their first site, rebranding, or replacing a dated one."
      />
      <TileHero
        variant="accentBlue"
        word="Services"
      />
      <TileHero
        variant="onPrimary"
        word="Internationalisation"
        intro="A long word shrinks its tiles to fit."
      />

      <Container>
        <h3 className="py-space-m type-label">Outline hero</h3>
      </Container>
      <OutlineHero
        variant="accentGreen"
        text="About us"
        lede="An AI-native web studio. You deal with whoever does the work."
      />
      <OutlineHero
        variant="accentBlue"
        text="Contact us"
        lede="Tell us about your business and what you need. We reply within a day."
      >
        <ContactLine>
          Email{' '}
          <TextLink
            as="a"
            href="mailto:hello@pixelhop.example"
          >
            hello@pixelhop.example
          </TextLink>
        </ContactLine>
        <ContactLine>
          Phone{' '}
          <TextLink
            as="a"
            href="tel:+440000000000"
          >
            +44 0000 000000
          </TextLink>
        </ContactLine>
      </OutlineHero>
      <OutlineHero text="Internationalisation" />

      <Container>
        <h3 className="py-space-m type-label">Split section</h3>
      </Container>
      <SplitSection>
        <SplitSection.Copy>
          <SectionLayout.Title>Who we are</SectionLayout.Title>
          <p>
            Pixelhop is an AI-native web studio. We design, write and build your
            site with current AI tools, so it goes live sooner.
          </p>
          <p>
            You talk to whoever does the work, directly, the whole way through.
          </p>
        </SplitSection.Copy>
        <SplitSection.Art>
          <SplitSection.Stage>
            <Placeholder label="[Studio art]" />
          </SplitSection.Stage>
          <SplitSection.Sticker label="AI-native" />
        </SplitSection.Art>
      </SplitSection>

      <Container>
        <h3 className="py-space-m type-label">Reason list</h3>
      </Container>
      <ReasonList
        variant="onPrimary"
        items={REASONS.map(({ icon, title, text }) => ({
          icon,
          title,
          children: text,
        }))}
      >
        <SectionLayout.Header>
          <SectionLayout.HeadingGroup>
            <SectionLayout.Eyebrow>01 Why Pixelhop</SectionLayout.Eyebrow>
            <SectionLayout.Title>
              Four ways we&apos;re different
            </SectionLayout.Title>
          </SectionLayout.HeadingGroup>
        </SectionLayout.Header>
      </ReasonList>
      <ReasonList
        items={[
          {
            icon: 'ai-native',
            title: REASONS[0].title,
            children: REASONS[0].text,
          },
          {
            title: REASONS[1].title,
            children: REASONS[1].text,
          },
        ]}
      >
        <SectionLayout.Header>
          <SectionLayout.HeadingGroup>
            <SectionLayout.Title>
              A list with and without icons
            </SectionLayout.Title>
          </SectionLayout.HeadingGroup>
        </SectionLayout.Header>
      </ReasonList>

      <Container>
        <h3 className="py-space-m type-label">Service grid</h3>
      </Container>
      <ServiceGridShowcase />

      <Container>
        <h3 className="py-space-m type-label">Project list</h3>
      </Container>
      <ProjectListShowcase />

      <Container>
        <h3 className="py-space-m type-label">Process step list</h3>
      </Container>
      <ProcessStepList
        items={[
          {
            number: '01',
            title: 'Chat',
            children: 'Tell us about your business and what you need.',
          },
          {
            number: '02',
            title: 'Design',
            children: 'We design it and share it for feedback.',
          },
          {
            number: '03',
            title: 'Build',
            children: 'We build it fast and keep you in the loop.',
          },
          {
            number: '04',
            title: 'Launch',
            children: 'We go live and hand it over.',
            variant: 'accentYellow',
          },
        ]}
      >
        <SectionLayout.Header>
          <SectionLayout.HeadingGroup>
            <SectionLayout.Eyebrow>04 How we work</SectionLayout.Eyebrow>
            <SectionLayout.Title>Four steps to launch</SectionLayout.Title>
          </SectionLayout.HeadingGroup>
          <Sticker
            variant="accentYellow"
            isDecorative={false}
            label="Fast turnaround: chat to launch in [X] weeks"
          />
        </SectionLayout.Header>
      </ProcessStepList>
      <ProcessStepList
        variant="accentBlue"
        items={[
          {
            number: '01',
            title: 'Chat',
            children: 'Tell us about your business and what you need.',
          },
          {
            number: '02',
            title: 'Design',
            children: 'We design it and share it for feedback.',
          },
          {
            number: '03',
            title: 'Build',
            children: 'We build it fast and keep you in the loop.',
          },
          {
            number: '04',
            title: 'Launch',
            children: 'Your new site goes live.',
            variant: 'accentInk',
          },
        ]}
      >
        <SectionLayout.Header>
          <SectionLayout.HeadingGroup>
            <SectionLayout.Title>
              A list with an ink last step
            </SectionLayout.Title>
          </SectionLayout.HeadingGroup>
        </SectionLayout.Header>
      </ProcessStepList>
      <ProcessStepList
        items={[
          {
            number: '01',
            title: 'Chat',
            children: 'Tell us about your business and what you need.',
          },
          {
            number: '02',
            title: 'Launch',
            children: 'We go live and hand it over.',
          },
        ]}
      >
        <SectionLayout.Header>
          <SectionLayout.HeadingGroup>
            <SectionLayout.Title>A list with two steps</SectionLayout.Title>
          </SectionLayout.HeadingGroup>
        </SectionLayout.Header>
      </ProcessStepList>

      <Container>
        <h3 className="py-space-m type-label">Call to action</h3>
      </Container>
      <CallToAction variant="onPrimary">
        <CallToAction.Copy>
          <SectionLayout.Title size="displayL">
            Next launch:
            <br />
            yours.
          </SectionLayout.Title>
          <ActionGroup>
            <Button
              as={Link}
              href="/"
              variant="onPrimary"
            >
              Start your project
              <Icon
                name="arrow-right"
                size="inherit"
              />
            </Button>
          </ActionGroup>
        </CallToAction.Copy>
        <BrowserSlot>Your site here</BrowserSlot>
      </CallToAction>

      <Container>
        <h3 className="py-space-m type-label">Confirmation</h3>
      </Container>
      <Container>
        <Confirmation
          title="Thanks."
          lede="We'll reply by email within a day. Here's what happens next."
        >
          <Confirmation.Steps>
            <NextStep
              as="li"
              number="1"
              lead="Chat."
            >
              We have a chat about your business and what you need.
            </NextStep>
            <NextStep
              as="li"
              number="2"
              lead="Design."
            >
              We design your site and shape it with you.
            </NextStep>
            <NextStep
              as="li"
              number="3"
              lead="Build."
            >
              We build it. You see it as it goes.
            </NextStep>
          </Confirmation.Steps>
          <Confirmation.Actions>
            <Button
              as={Link}
              href="/"
            >
              See our latest project
            </Button>
            <Button
              as={Link}
              href="/"
              variant="secondary"
            >
              See how we work
            </Button>
          </Confirmation.Actions>
        </Confirmation>
      </Container>

      <Container>
        <h3 className="py-space-m type-label">Status hero</h3>
      </Container>
      <StatusHero variant="accentPink">
        <StatusHero.Reels label="404">
          <Reel>
            <span>4</span>
            <span>7</span>
            <span>2</span>
            <span>9</span>
            <span>4</span>
          </Reel>
          <Reel variant="secondary">
            <span>0</span>
            <span>2</span>
            <span>9</span>
            <span>7</span>
            <span>0</span>
          </Reel>
          <Reel variant="accentBlue">
            <span>4</span>
            <span>9</span>
            <span>3</span>
            <span>2</span>
            <span>4</span>
          </Reel>
        </StatusHero.Reels>
        <StatusHero.Body
          title="Page not found."
          lede="The page may have moved, or the link has a typo."
        >
          <StatusHero.Actions>
            <Button
              as={Link}
              href="/"
            >
              Back to home
            </Button>
            <Button
              as={Link}
              href="/work"
              variant="secondary"
            >
              See our work
            </Button>
          </StatusHero.Actions>
        </StatusHero.Body>
      </StatusHero>
      <StatusHero variant="accentPink">
        <StatusHero.Reels label="Oops">
          <Reel>
            <Logo
              layout="mark"
              isDecorative={true}
            />
          </Reel>
          <Reel variant="secondary">
            <Logo
              layout="mark"
              isDecorative={true}
            />
          </Reel>
          <Reel variant="accentBlue">
            <span>P</span>
          </Reel>
          <Reel variant="accentGreen">
            <span>S</span>
          </Reel>
        </StatusHero.Reels>
        <StatusHero.Body
          title="Something broke on our end."
          lede="It's not you. Try again in a moment."
        >
          <StatusHero.Actions>
            <Button type="button">Try again</Button>
          </StatusHero.Actions>
          <ContactLine>
            Email{' '}
            <TextLink
              as="a"
              href="mailto:hello@pixelhop.example"
            >
              hello@pixelhop.example
            </TextLink>
          </ContactLine>
        </StatusHero.Body>
      </StatusHero>
      <StatusHero variant="accentBlue">
        <StatusHero.Reels label="Fives">
          <Reel>
            <span>5</span>
            <span>1</span>
            <span>5</span>
          </Reel>
          <Reel variant="secondary">
            <span>5</span>
            <span>2</span>
            <span>5</span>
          </Reel>
          <Reel variant="accentGreen">
            <span>5</span>
            <span>3</span>
            <span>5</span>
          </Reel>
          <Reel>
            <span>5</span>
            <span>4</span>
            <span>5</span>
          </Reel>
          <Reel variant="secondary">
            <span>5</span>
            <span>6</span>
            <span>5</span>
          </Reel>
        </StatusHero.Reels>
        <StatusHero.Body title="Five reels fit at 320px." />
      </StatusHero>
    </>
  );
};

export default FoundationsPage;
