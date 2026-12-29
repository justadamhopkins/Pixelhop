import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const browserFrameVariants = sva({
  slots: ['root', 'bar', 'dot', 'body'],
  base: {
    root: 'overflow-hidden rounded-retro-frame border-retro',
    bar: 'flex gap-1.5 border-b-retro px-3 py-2.25',
    dot: 'rounded-retro-round border-retro-fine p-[3.5px]',
    body: 'aspect-3/2 overflow-hidden [&>img]:size-full [&>img]:object-cover',
  },
  variants: {
    variant: {
      primary: {
        root: 'border-retro-ink bg-retro-surface',
        bar: 'border-retro-ink bg-retro-primary',
        dot: 'border-retro-ink',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TBrowserFrameVariants = VariantsOf<typeof browserFrameVariants>;
