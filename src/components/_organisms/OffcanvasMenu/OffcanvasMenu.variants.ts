import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const offcanvasMenuHeaderVariants = cva({
  base: 'flex min-h-20 items-center justify-between gap-3 py-0 pr-4 pl-5',
  variants: {
    variant: {
      primary: 'border-b-4 border-ink',
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TOffcanvasMenuHeaderVariants = VariantsOf<
  typeof offcanvasMenuHeaderVariants
>;
