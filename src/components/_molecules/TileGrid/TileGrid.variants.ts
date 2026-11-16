import { cva, sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const tileGridVariants = sva({
  slots: ['root', 'item', 'tile', 'number', 'title'],
  base: {
    root: 'grid grid-cols-2 gap-0.75 border-3 shadow-md md:grid-cols-4',
    item: 'flex',
    tile: 'flex grow flex-col justify-between gap-space-m px-space-s py-space-l transition hover:-translate-y-0.5 focus-visible:relative focus-visible:z-10 motion-reduce:transform-none',
    number: 'type-small font-bold',
    title: 'font-heading text-body-lg leading-[1.05] uppercase',
  },
  variants: {
    variant: { primary: { root: 'border-ink bg-ink' } },
  },
  defaultVariants: { variant: 'primary' },
});

export type TTileGridVariants = VariantsOf<typeof tileGridVariants>;

export const tileGridTileVariants = cva({
  variants: {
    variant: {
      primary: 'bg-primary text-ink',
      accentBlue: 'bg-accent-blue text-ink',
      accentPink: 'bg-accent-pink text-ink',
      secondary: 'bg-surface text-ink',
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TTileGridTileVariants = VariantsOf<typeof tileGridTileVariants>;
