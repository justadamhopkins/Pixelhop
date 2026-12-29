import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const eyebrowVariants = cva({
  base: "inline-flex items-center gap-2.5 type-retro-label-s before:size-3 before:content-['']",
  variants: {
    variant: {
      primary: 'text-retro-ink before:bg-current',
      onInk: 'text-retro-primary before:bg-current',
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TEyebrowVariants = VariantsOf<typeof eyebrowVariants>;
