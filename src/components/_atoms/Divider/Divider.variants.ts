import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const dividerVariants = cva({
  base: 'border-0 border-t-retro',
  variants: {
    variant: {
      primary: 'border-retro-ink',
      onInk: 'border-retro-on-ink',
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TDividerVariants = VariantsOf<typeof dividerVariants>;
