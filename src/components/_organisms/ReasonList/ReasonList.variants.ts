import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const reasonListVariants = cva({
  base: 'border-t-3',
  variants: { variant: { primary: 'border-ink' } },
  defaultVariants: { variant: 'primary' },
});

export type TReasonListVariants = VariantsOf<typeof reasonListVariants>;
