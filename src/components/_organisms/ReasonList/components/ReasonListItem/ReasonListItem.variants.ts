import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const reasonListItemVariants = cva({
  base: 'border-b-3 py-space-m',
  variants: { variant: { primary: 'border-ink' } },
  defaultVariants: { variant: 'primary' },
});

export type TReasonListItemVariants = VariantsOf<typeof reasonListItemVariants>;
