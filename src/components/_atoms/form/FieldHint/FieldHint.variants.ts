import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const fieldHintVariants = cva({
  base: 'type-retro-small font-semibold',
  variants: {
    variant: { primary: 'text-retro-ink' },
  },
  defaultVariants: { variant: 'primary' },
});

export type TFieldHintVariants = VariantsOf<typeof fieldHintVariants>;
