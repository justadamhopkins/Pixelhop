import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const tileGridVariants = cva({
  base: 'grid grid-cols-2 gap-0.75 border-3 shadow-md md:grid-cols-4',
  variants: {
    variant: { primary: 'border-ink bg-ink' },
  },
  defaultVariants: { variant: 'primary' },
});

export type TTileGridVariants = VariantsOf<typeof tileGridVariants>;
