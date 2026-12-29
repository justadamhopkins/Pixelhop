import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const noteVariants = cva({
  base: 'max-w-[26ch] type-retro-body font-bold text-balance lg:text-right',
  variants: {
    variant: { primary: 'text-retro-ink' },
  },
  defaultVariants: { variant: 'primary' },
});

export type TNoteVariants = VariantsOf<typeof noteVariants>;
