import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const introVariants = cva({
  base: 'type-body-lg',
  variants: {
    variant: { primary: 'text-ink', onInk: 'text-surface' },
  },
  defaultVariants: { variant: 'primary' },
});

export type TIntroVariants = VariantsOf<typeof introVariants>;
