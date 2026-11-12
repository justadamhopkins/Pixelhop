import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const eyebrowVariants = cva({
  base: "inline-flex items-center gap-2.5 type-label before:size-3 before:content-['']",
  variants: {
    variant: {
      primary: 'text-ink before:bg-current',
      'on-ink': 'text-primary before:bg-current',
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TEyebrowVariants = VariantsOf<typeof eyebrowVariants>;
