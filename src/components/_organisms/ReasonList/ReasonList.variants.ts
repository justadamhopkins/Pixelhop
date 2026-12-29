import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const reasonListVariants = cva({
  base: 'grid grid-cols-1 sm:grid-cols-2 sm:gap-x-retro-3xl',
  variants: {},
});

export type TReasonListVariants = VariantsOf<typeof reasonListVariants>;
