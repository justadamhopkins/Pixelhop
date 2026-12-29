import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const navListVariants = cva({
  base: 'flex',
  variants: {
    size: {
      md: 'flex-wrap gap-x-retro-xl',
      lg: 'flex-col',
    },
  },
  defaultVariants: { size: 'md' },
});

export type TNavListVariants = VariantsOf<typeof navListVariants>;
