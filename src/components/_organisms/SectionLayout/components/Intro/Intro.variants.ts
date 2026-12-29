import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const introVariants = cva({
  base: 'type-retro-body font-bold sm:text-right',
  variants: {
    variant: { primary: 'text-retro-ink', onInk: 'text-retro-on-ink' },
    size: { fluid: '', lg: 'max-w-4xl' },
  },
  defaultVariants: { variant: 'primary', size: 'fluid' },
});

export type TIntroVariants = VariantsOf<typeof introVariants>;
