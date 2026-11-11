import { cva } from '@libs/classRecipe/recipe';

export const textLinkRecipe = cva({
  base: 'inline-flex min-h-11 items-center gap-2 hover:bg-primary hover:text-ink',
  variants: { variant: { primary: '' } },
  defaultVariants: { variant: 'primary' },
});
