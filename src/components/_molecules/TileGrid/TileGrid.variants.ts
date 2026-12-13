import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const tileGridVariants = cva({
  base: 'grid gap-0.75 rounded-retro-card border-retro @lg:grid-cols-2 @3xl:grid-cols-4',
  variants: {
    variant: { primary: 'border-retro-ink bg-retro-ink' },
  },
  defaultVariants: { variant: 'primary' },
});

export type TTileGridVariants = VariantsOf<typeof tileGridVariants>;
