import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const confirmationVariants = sva({
  slots: ['root', 'lede'],
  base: {
    root: 'flex flex-col items-start gap-retro-xl',
    lede: 'max-w-[40ch] type-retro-body-l font-semibold',
  },
  variants: {
    variant: {
      primary: { root: 'text-retro-ink', lede: 'text-retro-ink' },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TConfirmationVariants = VariantsOf<typeof confirmationVariants>;
