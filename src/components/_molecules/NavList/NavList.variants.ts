import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const navListVariants = sva({
  slots: ['root', 'list', 'item'],
  base: {},
  variants: {
    variant: { primary: { item: 'border-ink' } },
    size: {
      md: { list: 'flex flex-wrap gap-space-2xs' },
      lg: { list: 'flex flex-col', item: 'border-b-3' },
    },
  },
  defaultVariants: { variant: 'primary', size: 'md' },
});

export type TNavListVariants = VariantsOf<typeof navListVariants>;
