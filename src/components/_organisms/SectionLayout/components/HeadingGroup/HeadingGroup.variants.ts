import { cva } from '@libs/classRecipe/recipe';

export const headingGroupVariants = cva({
  base: 'flex flex-col gap-space-s',
  variants: { variant: { primary: '' } },
  defaultVariants: { variant: 'primary' },
});
