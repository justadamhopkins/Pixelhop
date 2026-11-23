import { cva } from '@libs/classRecipe/recipe';

export const headerVariants = cva({
  base: 'flex flex-wrap items-end justify-between gap-space-s',
  variants: { variant: { primary: '' } },
  defaultVariants: { variant: 'primary' },
});
