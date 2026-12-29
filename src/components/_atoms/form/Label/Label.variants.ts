import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const labelVariants = sva({
  slots: ['root', 'optional'],
  base: {
    root: 'type-retro-label-s font-extrabold tracking-[0.02em]',
    optional: 'font-semibold tracking-normal normal-case',
  },
  variants: {
    variant: {
      primary: { root: 'text-retro-ink' },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TLabelVariants = VariantsOf<typeof labelVariants>;
