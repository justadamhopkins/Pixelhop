import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const iconVariants = cva({
  base: 'shrink-0',
  variants: {
    size: {
      inherit: 'size-[1em]',
      sm: 'size-4',
      md: 'size-6',
      lg: 'size-8',
      xl: 'size-12',
      '2xl': 'size-45 max-w-full sm:size-70',
    },
  },
  defaultVariants: { size: 'md' },
});

export type TIconVariants = VariantsOf<typeof iconVariants>;
