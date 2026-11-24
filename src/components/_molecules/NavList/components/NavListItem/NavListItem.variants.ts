import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const navListItemVariants = cva({
  variants: {
    variant: { primary: 'border-ink' },
    size: { md: '', lg: 'border-b-3' },
  },
  defaultVariants: { variant: 'primary', size: 'md' },
});

export type TNavListItemVariants = VariantsOf<typeof navListItemVariants>;
