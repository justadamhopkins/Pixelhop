import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const formAlertVariants = sva({
  slots: ['root', 'body'],
  base: {
    root: 'flex flex-col gap-2.5 rounded-retro-card border-retro px-6 py-5',
    body: 'font-semibold',
  },
  variants: {
    variant: {
      primary: { root: 'border-retro-ink bg-retro-error text-retro-ink' },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TFormAlertVariants = VariantsOf<typeof formAlertVariants>;
