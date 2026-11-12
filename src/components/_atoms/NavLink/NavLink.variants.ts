import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const navLinkVariants = cva({
  base: 'no-underline',
  variants: {
    variant: {
      primary:
        'inline-flex min-h-11 items-center border-3 border-transparent px-3 font-body text-body font-bold hover:bg-primary aria-[current=page]:border-ink aria-[current=page]:bg-primary',
      large: 'block py-3 type-h3 hover:bg-primary',
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TNavLinkVariants = VariantsOf<typeof navLinkVariants>;
