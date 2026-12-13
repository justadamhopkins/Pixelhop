import { ListRenderer } from '@utilities/ListRenderer';

import { type TWordmarkCell, WordmarkCell } from './components/WordmarkCell';

/** PIXELH(bunny)P, one cell per grid column. */
const WORDMARK_CELLS: TWordmarkCell[] = [
  { kind: 'letter', letter: 'P', variant: 'primary' },
  { kind: 'letter', letter: 'I', variant: 'secondary' },
  { kind: 'letter', letter: 'X', variant: 'secondary' },
  { kind: 'letter', letter: 'E', variant: 'secondary' },
  { kind: 'letter', letter: 'L', variant: 'secondary' },
  { kind: 'letter', letter: 'H', variant: 'primary' },
  { kind: 'bunny' },
  { kind: 'letter', letter: 'P', variant: 'secondary' },
];

/**
 * Tiled PIXELH(bunny)P wordmark. It reads once as "Pixelhop"; the tiles are
 * hidden from assistive tech. Letter size scales with the wordmark's width.
 */
export const Brand = () => (
  <p
    role="img"
    aria-label="Pixelhop"
    className="@container max-w-190 shrink grow basis-130 overflow-hidden rounded-retro-card border-retro border-retro-on-ink"
  >
    <span
      aria-hidden="true"
      className="grid grid-cols-8 gap-0.75 bg-retro-ink text-[min(calc(100cqw/8*0.72),88px)] leading-[0.8]"
    >
      <ListRenderer
        items={WORDMARK_CELLS}
        render={({ item }) => <WordmarkCell cell={item} />}
      />
    </span>
  </p>
);
