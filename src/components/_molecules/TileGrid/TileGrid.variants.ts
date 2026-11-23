import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const tileGridVariants = sva({
  slots: ['root', 'item'],
  base: {
    root: 'grid grid-cols-2 gap-0.75 border-3 shadow-md md:grid-cols-4',
    item: 'flex',
  },
  variants: {
    variant: { primary: { root: 'border-ink bg-ink' } },
  },
  defaultVariants: { variant: 'primary' },
});

export type TTileGridVariants = VariantsOf<typeof tileGridVariants>;
