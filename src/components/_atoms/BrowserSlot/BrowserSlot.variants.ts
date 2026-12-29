import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const browserSlotVariants = sva({
  slots: ['root', 'bar', 'dot', 'body'],
  base: {
    root: 'flex rotate-2 flex-col rounded-retro-frame border-retro border-dashed',
    bar: 'flex gap-1.5 border-b-retro border-dashed px-3 py-2.25',
    dot: 'rounded-retro-round border-retro-fine p-[3.5px]',
    body: 'grid aspect-3/2 place-items-center p-retro-s text-center type-retro-label-m',
  },
  variants: {
    variant: {
      primary: {
        root: 'border-retro-ink text-retro-ink',
        bar: 'border-retro-ink',
        dot: 'border-retro-ink',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TBrowserSlotVariants = VariantsOf<typeof browserSlotVariants>;
