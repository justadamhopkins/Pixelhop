import { cva } from '@libs/classRecipe/recipe';

export const highlightRecipe = cva({
  base: 'px-2 text-ink box-decoration-clone',
  variants: { variant: { primary: 'bg-primary', paper: 'bg-surface' } },
  defaultVariants: { variant: 'primary' },
});
