import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const nextStepVariants = sva({
  slots: ['root', 'lead', 'text'],
  base: {
    root: 'flex items-center gap-retro-s px-5.5 py-4.5',
    lead: 'font-black',
    text: 'min-w-0 type-retro-body font-bold wrap-anywhere',
  },
  variants: {
    variant: {
      primary: { root: 'text-retro-ink' },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TNextStepVariants = VariantsOf<typeof nextStepVariants>;
