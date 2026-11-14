import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const tileVariants = cva({
  base: 'inline-flex shrink-0 items-center justify-center border-3',
  variants: {
    variant: {
      primary: 'border-ink bg-primary',
      secondary: 'border-ink bg-surface',
    },
    size: { sm: 'size-11', md: 'size-14', lg: 'size-16' },
    hasShadow: { true: 'shadow-sm' },
  },
  defaultVariants: { variant: 'primary', size: 'lg' },
});

export type TTileVariants = VariantsOf<typeof tileVariants>;
