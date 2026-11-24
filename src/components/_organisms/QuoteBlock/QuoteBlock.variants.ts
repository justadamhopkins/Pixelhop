import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

// max-w-252.5 is the 1000px quote width (max-w-250) plus the 10px of shadow
// room (pr-2.5), since the box includes its padding.
export const quoteBlockVariants = cva({
  base: 'max-w-252.5 pr-2.5 pb-2.5',
  variants: { variant: { primary: '' } },
  defaultVariants: { variant: 'primary' },
});

export type TQuoteBlockVariants = VariantsOf<typeof quoteBlockVariants>;
