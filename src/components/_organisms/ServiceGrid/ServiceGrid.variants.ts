import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const serviceGridVariants = cva({
  base: 'grid grid-cols-1 gap-retro-m',
  variants: {
    layout: {
      grid: 'sm:grid-cols-2 sm:*:nth-4:col-span-2 sm:max-lg:*:nth-1:col-span-2 lg:grid-cols-3 lg:*:nth-1:row-span-2',
      stack: '',
    },
  },
  defaultVariants: { layout: 'grid' },
});

export type TServiceGridVariants = VariantsOf<typeof serviceGridVariants>;
