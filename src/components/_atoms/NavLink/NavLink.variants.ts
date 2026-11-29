import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const navLinkVariants = cva({
  base: 'transition-colors',
  variants: {
    variant: {
      primary:
        'border-transparent hover:bg-primary aria-[current=page]:border-ink aria-[current=page]:bg-primary',
    },
    size: {
      md: 'inline-flex items-center border-3 px-3 py-1.75 type-body font-bold',
      lg: 'flex items-center justify-between gap-3 px-5 py-6 type-h3',
    },
  },
  defaultVariants: { variant: 'primary', size: 'md' },
});

export type TNavLinkVariants = VariantsOf<typeof navLinkVariants>;
