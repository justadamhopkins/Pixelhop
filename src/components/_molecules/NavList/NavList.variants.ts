import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const navListVariants = cva({
  base: 'flex',
  variants: {
    size: {
      md: 'flex-wrap gap-space-2xs',
      lg: 'flex-col',
    },
  },
  defaultVariants: { size: 'md' },
});

export type TNavListVariants = VariantsOf<typeof navListVariants>;
