import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const introVariants = cva({
  base: 'type-body-lg',
  variants: {
    variant: { primary: 'text-ink', onInk: 'text-surface' },
    size: { fluid: '', lg: 'max-w-4xl' },
  },
  defaultVariants: { variant: 'primary', size: 'fluid' },
});

export type TIntroVariants = VariantsOf<typeof introVariants>;
