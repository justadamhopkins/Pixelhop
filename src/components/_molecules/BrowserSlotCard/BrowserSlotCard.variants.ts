import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const browserSlotCardVariants = sva({
  slots: ['root', 'layout', 'content', 'stage'],
  base: {
    root: '@container rounded-retro-panel border-retro',
    layout:
      'grid items-center gap-retro-2xl p-retro-l @3xl:grid-cols-2 @3xl:p-retro-2xl',
    content: 'flex min-w-0 flex-col items-start gap-retro-l',
    stage: 'min-w-0',
  },
  variants: {
    variant: {
      primary: { root: 'border-retro-ink bg-retro-primary text-retro-ink' },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TBrowserSlotCardVariants = VariantsOf<
  typeof browserSlotCardVariants
>;
