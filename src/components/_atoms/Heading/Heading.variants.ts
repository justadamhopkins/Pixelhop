import { cva } from '@libs/classRecipe/recipe';

export const headingRecipe = cva({
  variants: {
    variant: {
      primary: 'type-h2',
      display: 'type-display',
      h3: 'type-h3',
    },
  },
  defaultVariants: { variant: 'primary' },
});
