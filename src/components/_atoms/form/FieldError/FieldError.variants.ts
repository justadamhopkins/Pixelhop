import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const fieldErrorVariants = cva({
  base: 'flex items-center gap-2 type-retro-small font-extrabold',
  variants: {
    variant: { primary: 'text-retro-ink' },
  },
  defaultVariants: { variant: 'primary' },
});

export type TFieldErrorVariants = VariantsOf<typeof fieldErrorVariants>;
