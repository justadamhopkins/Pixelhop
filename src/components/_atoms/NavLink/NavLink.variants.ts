import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const navLinkVariants = cva({
  variants: {
    variant: { primary: 'hover:bg-primary' },
    size: {
      md: 'inline-flex items-center border-3 px-3 py-1.75 type-body font-bold',
      lg: 'flex items-center justify-between gap-3 type-h3',
    },
  },
  compoundVariants: [
    {
      variants: { variant: 'primary', size: 'md' },
      className:
        'border-transparent aria-[current=page]:border-ink aria-[current=page]:bg-primary',
    },
    {
      variants: { variant: 'primary', size: 'lg' },
      className: 'px-5 py-6 aria-[current=page]:bg-primary',
    },
  ],
  defaultVariants: { variant: 'primary', size: 'md' },
});

export type TNavLinkVariants = VariantsOf<typeof navLinkVariants>;
