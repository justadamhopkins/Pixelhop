import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const navListItemVariants = cva({
  variants: {
    variant: { primary: 'border-retro-ink' },
    size: { md: '', lg: 'border-b-retro' },
  },
  defaultVariants: { variant: 'primary', size: 'md' },
});

export type TNavListItemVariants = VariantsOf<typeof navListItemVariants>;
