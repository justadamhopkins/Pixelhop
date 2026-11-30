import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const serviceGridVariants = cva({
  base: 'grid grid-cols-1 gap-space-m',
  variants: {
    layout: {
      grid: 'pr-1.5 pb-1.5 sm:grid-cols-2',
      stack: 'pr-2.5 pb-2.5',
    },
  },
  defaultVariants: { layout: 'grid' },
});

export type TServiceGridVariants = VariantsOf<typeof serviceGridVariants>;
