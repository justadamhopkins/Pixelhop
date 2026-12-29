import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const actionGroupVariants = cva({
  base: 'flex shrink-0 gap-retro-s max-sm:basis-full',
  variants: {
    layout: {
      row: 'flex-wrap max-sm:*:basis-full',
      stack: 'flex-col',
    },
  },
  defaultVariants: { layout: 'row' },
});

export type TActionGroupVariants = VariantsOf<typeof actionGroupVariants>;
