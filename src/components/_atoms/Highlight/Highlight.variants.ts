import { cva } from '@libs/classRecipe/recipe';

export const highlightVariants = cva({
  base: 'px-2 box-decoration-clone',
  variants: {
    variant: {
      primary: 'bg-primary text-ink',
      paper: 'bg-surface text-ink',
    },
  },
  defaultVariants: { variant: 'primary' },
});
