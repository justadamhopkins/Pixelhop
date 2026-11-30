import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const headingVariants = cva({
  variants: {
    variant: { primary: 'text-ink', onInk: 'text-surface' },
    size: {
      displayXl: 'type-display-xl wrap-break-word',
      display: 'type-display',
      h2: 'type-h2',
      h3: 'type-h3',
    },
  },
  defaultVariants: { variant: 'primary', size: 'h2' },
});

export type THeadingVariants = VariantsOf<typeof headingVariants>;
