import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const processStepItemVariants = cva({
  base: 'grid min-w-0 border-retro-ink not-first:border-t-retro',
  variants: {},
});

export type TProcessStepItemVariants = VariantsOf<
  typeof processStepItemVariants
>;
