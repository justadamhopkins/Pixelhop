import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const reasonListItemVariants = cva({
  base: 'grid',
  variants: {},
});

export type TReasonListItemVariants = VariantsOf<typeof reasonListItemVariants>;
