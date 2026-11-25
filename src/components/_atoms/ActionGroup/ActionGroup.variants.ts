import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const actionGroupVariants = cva({
  base: 'flex shrink-0 gap-space-s max-md:basis-full',
  variants: {
    layout: {
      row: 'flex-wrap max-md:*:basis-full',
      stack: 'flex-col',
    },
  },
  defaultVariants: { layout: 'row' },
});

export type TActionGroupVariants = VariantsOf<typeof actionGroupVariants>;
