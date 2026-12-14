import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const noteVariants = cva({
  base: 'max-w-[26ch] type-retro-body font-bold text-balance sm:text-right',
  variants: {
    variant: { primary: 'text-retro-ink', onInk: 'text-retro-on-ink' },
  },
  defaultVariants: { variant: 'primary' },
});

export type TNoteVariants = VariantsOf<typeof noteVariants>;
