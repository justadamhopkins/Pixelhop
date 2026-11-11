const COLOURS = [
  { name: 'surface', className: 'bg-surface' },
  { name: 'ink', className: 'bg-ink' },
  { name: 'on-ink', className: 'bg-on-ink' },
  { name: 'primary', className: 'bg-primary' },
  { name: 'accent-pink', className: 'bg-accent-pink' },
  { name: 'accent-blue', className: 'bg-accent-blue' },
  { name: 'accent-green', className: 'bg-accent-green' },
  { name: 'placeholder', className: 'bg-placeholder' },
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

const FoundationsPage = () => {
  return (
    <div className="max-w-content gap-2xl-3xl px-s-xl py-2xl-3xl mx-auto flex flex-col">
      <section className="gap-m flex flex-col">
        <h2 className="type-label">Colour</h2>
        <ul className="gap-s grid grid-cols-2 md:grid-cols-4">
          {COLOURS.map(({ name, className }) => (
            <li
              key={name}
              className="border-ink border-3"
            >
              <div className={`border-ink h-20 border-b-3 ${className}`} />
              <p className="type-small p-2xs">{name}</p>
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
        <div className="gap-l flex flex-wrap items-center">
          <button
            type="button"
            className="type-body border-ink bg-primary px-m py-xs border-3 shadow-md transition hover:translate-0.75 hover:shadow-xs active:translate-1.5 active:shadow-none"
          >
            Button
          </button>
          <a
            href="/"
            className="type-small border-ink bg-surface p-m border-3 no-underline shadow-md transition hover:-translate-y-0.5"
          >
            Card lifts 2px
          </a>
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
    </div>
  );
};

export default FoundationsPage;
