import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const navLinkVariants = cva({
  base: 'no-underline',
  variants: {
    variant: { primary: 'hover:bg-primary' },
    size: {
      md: 'inline-flex min-h-11 items-center border-3 px-3 font-body text-body font-bold',
      lg: 'block py-3 type-h3',
    },
  },
  compoundVariants: [
    {
      variants: { variant: 'primary', size: 'md' },
      className:
        'border-transparent aria-[current=page]:border-ink aria-[current=page]:bg-primary',
    },
  ],
  defaultVariants: { variant: 'primary', size: 'md' },
});

export type TNavLinkVariants = VariantsOf<typeof navLinkVariants>;
