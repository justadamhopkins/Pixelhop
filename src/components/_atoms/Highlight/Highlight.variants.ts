import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const highlightVariants = cva({
  base: 'px-2 box-decoration-clone',
  variants: {
    variant: {
      primary: 'bg-primary text-ink',
      secondary: 'bg-surface text-ink',
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type THighlightVariants = VariantsOf<typeof highlightVariants>;
