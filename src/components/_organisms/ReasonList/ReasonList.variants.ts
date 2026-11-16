import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const reasonListVariants = sva({
  slots: ['list', 'item'],
  base: {
    list: 'border-t-3',
    item: 'border-b-3 py-space-m',
  },
  variants: {
    variant: { primary: { list: 'border-ink', item: 'border-ink' } },
  },
  defaultVariants: { variant: 'primary' },
});

export type TReasonListVariants = VariantsOf<typeof reasonListVariants>;
