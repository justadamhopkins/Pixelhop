import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const siteHeaderVariants = sva({
  slots: ['inner'],
  base: {
    inner: 'flex items-center justify-between gap-4 py-3.5',
  },
  variants: {
    variant: {
      primary: {},
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TSiteHeaderVariants = VariantsOf<typeof siteHeaderVariants>;
