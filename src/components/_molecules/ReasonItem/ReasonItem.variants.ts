import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const reasonItemVariants = sva({
  slots: ['root', 'text'],
  base: {
    root: 'flex flex-col items-start gap-retro-xs border-t-retro pt-7 pb-retro-2xl',
    text: 'type-retro-body',
  },
  variants: {
    variant: {
      primary: {
        root: 'border-retro-ink text-retro-ink',
        text: 'text-retro-ink',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TReasonItemVariants = VariantsOf<typeof reasonItemVariants>;
