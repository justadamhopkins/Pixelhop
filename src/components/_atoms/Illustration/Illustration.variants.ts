import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const illustrationVariants = cva({
  base: 'h-auto w-full shrink-0',
  variants: {},
});

export type TIllustrationVariants = VariantsOf<typeof illustrationVariants>;
