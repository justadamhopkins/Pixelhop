import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const headingVariants = cva({
  variants: {
    variant: {
      primary: 'type-h2',
      display: 'type-display',
      h3: 'type-h3',
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type THeadingVariants = VariantsOf<typeof headingVariants>;
