import { cva } from '@libs/classRecipe/recipe';

export const tileRecipe = cva({
  base: 'inline-flex shrink-0 items-center justify-center border-3 border-ink',
  variants: {
    variant: { primary: 'bg-primary', paper: 'bg-surface' },
    size: { sm: 'size-11', md: 'size-14', lg: 'size-16' },
    hasShadow: { true: 'shadow-sm' },
  },
  defaultVariants: { variant: 'primary', size: 'lg' },
});
