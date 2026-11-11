import { Icon, type TIconName } from '@atoms/Icon';
import { Tile } from '@atoms/Tile';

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

const BUTTON_STATES = [
  { name: 'Rest', className: 'shadow-md' },
  { name: 'Hover', className: 'translate-0.75 shadow-xs' },
  { name: 'Press', className: 'translate-1.5 shadow-none' },
  {
    name: 'Focus',
    className: 'shadow-md outline-3 outline-offset-4 outline-focus',
  },
];

const BUTTON_CLASS_NAME =
  'type-body border-ink bg-primary text-on-primary px-m py-xs border-3';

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
  { name: '3xs', className: 'w-3xs' },
  { name: '2xs', className: 'w-2xs' },
  { name: 'xs', className: 'w-xs' },
  { name: 's', className: 'w-s' },
  { name: 'm', className: 'w-m' },
  { name: 'l', className: 'w-l' },
  { name: 'xl', className: 'w-xl' },
  { name: '2xl', className: 'w-2xl' },
  { name: '3xl', className: 'w-3xl' },
  { name: '2xl-3xl', className: 'w-2xl-3xl' },
  { name: 's-xl', className: 'w-s-xl' },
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
    <div className="max-w-content gap-2xl-3xl px-s-xl py-2xl-3xl mx-auto flex flex-col">
      <section className="gap-m flex flex-col">
        <h2 className="type-label">Colour</h2>
        <ul className="gap-s grid grid-cols-2 md:grid-cols-4">
          {COLOURS.map(({ name, palette, className }) => (
            <li
              key={name}
              className="border-ink border-3"
            >
              <div className={`border-ink h-20 border-b-3 ${className}`} />
              <p className="type-small p-2xs flex flex-col">
                <code>{name}</code>
                <span>{palette}</span>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="gap-m flex flex-col">
        <h2 className="type-label">Type</h2>
        <ul className="flex flex-col">
          {TYPE.map(({ name, className, sample }) => (
            <li
              key={name}
              className="gap-s border-ink py-xs flex flex-wrap items-baseline justify-between border-b-3"
            >
              <span className={className}>{sample}</span>
              <code className="type-small">{name}</code>
            </li>
          ))}
        </ul>
      </section>

      <section className="gap-m flex flex-col">
        <h2 className="type-label">Spacing</h2>
        <ul className="gap-2xs flex flex-col">
          {SPACING.map(({ name, className }) => (
            <li
              key={name}
              className="gap-s flex items-center"
            >
              <code className="type-small w-20">{name}</code>
              <div
                className={`border-ink bg-primary h-4 border-3 ${className}`}
              />
            </li>
          ))}
        </ul>
      </section>

      <section className="gap-m flex flex-col">
        <h2 className="type-label">Edges and shadows</h2>
        <ul className="gap-l grid grid-cols-1 sm:grid-cols-3">
          {SHADOWS.map(({ name, className }) => (
            <li
              key={name}
              className={`type-small border-ink bg-surface p-m border-3 ${className}`}
            >
              {name}
            </li>
          ))}
        </ul>
        <div className="border-ink bg-ink p-m text-on-ink shadow-primary gap-xs flex flex-col border-3 shadow-md">
          <h3 className="type-h3">Heading on ink</h3>
          <p>
            Text on ink with an <a href="/">inline link</a>.
          </p>
        </div>
      </section>

      <section className="gap-m flex flex-col">
        <h2 className="type-label">Motion</h2>
        <p>
          Transitions run at 120ms and are instant when reduced motion is
          requested. Buttons slide into their shadow, cards lift 2px.
        </p>
        <ul className="gap-l flex flex-wrap items-center">
          {BUTTON_STATES.map(({ name, className }) => (
            <li
              key={name}
              className="gap-xs flex flex-col items-start"
            >
              <code className="type-small">{name}</code>
              <span className={`${BUTTON_CLASS_NAME} ${className}`}>
                Button
              </span>
            </li>
          ))}
        </ul>
        <div className="gap-l flex flex-wrap items-center">
          <button
            type="button"
            className={`${BUTTON_CLASS_NAME} shadow-md transition hover:translate-0.75 hover:shadow-xs active:translate-1.5 active:shadow-none`}
          >
            Try me
          </button>
          <a
            href="/"
            className="type-small border-ink bg-surface p-m border-3 no-underline shadow-md transition hover:-translate-y-0.5"
          >
            Card lifts 2px
          </a>
        </div>
        <div className="bg-ink p-l gap-l flex flex-wrap items-center">
          <button
            type="button"
            className={`${BUTTON_CLASS_NAME} shadow-primary shadow-md transition hover:translate-0.75 hover:shadow-xs active:translate-1.5 active:shadow-none`}
          >
            Button on ink
          </button>
        </div>
      </section>

      <section className="gap-m flex flex-col">
        <h2 className="type-label">Elements</h2>
        <p>
          Body copy with an <a href="/">inline link</a>.
        </p>
        <input
          type="text"
          placeholder="Placeholder text"
          className="type-body border-ink bg-surface px-s py-xs border-3 shadow-sm"
        />
      </section>

      <section className="gap-m flex flex-col">
        <h2 className="type-label">Icon</h2>
        <ul className="gap-m flex flex-wrap items-center">
          {ICON_NAMES.map(name => (
            <li
              key={name}
              className="gap-xs flex flex-col items-start"
            >
              <Icon name={name} />
              <code className="type-small">{name}</code>
            </li>
          ))}
        </ul>
        <div className="gap-m flex flex-wrap items-end">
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

      <section className="gap-m flex flex-col">
        <h2 className="type-label">Tile</h2>
        <div className="gap-m flex flex-wrap items-center">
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
    </div>
  );
};

export default FoundationsPage;
