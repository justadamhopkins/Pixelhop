import { cva } from '@libs/classRecipe/recipe';

export const textLinkVariants = cva({
  base: 'inline-flex min-h-11 items-center gap-2',
  variants: { variant: { primary: 'hover:bg-primary hover:text-ink' } },
  defaultVariants: { variant: 'primary' },
});
