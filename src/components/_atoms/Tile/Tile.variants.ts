import { cva } from '@libs/classRecipe/recipe';

export const tileVariants = cva({
  base: 'inline-flex shrink-0 items-center justify-center border-3',
  variants: {
    variant: {
      primary: 'border-ink bg-primary',
      paper: 'border-ink bg-surface',
    },
    size: { sm: 'size-11', md: 'size-14', lg: 'size-16' },
    hasShadow: { true: 'shadow-sm' },
  },
  defaultVariants: { variant: 'primary', size: 'lg' },
});
