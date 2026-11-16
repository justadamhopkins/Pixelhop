import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const quoteBlockVariants = sva({
  slots: ['room', 'quote'],
  base: {
    room: 'pr-2.5 pb-2.5',
    quote: 'max-w-250',
  },
  variants: { variant: { primary: {} } },
  defaultVariants: { variant: 'primary' },
});

export type TQuoteBlockVariants = VariantsOf<typeof quoteBlockVariants>;
