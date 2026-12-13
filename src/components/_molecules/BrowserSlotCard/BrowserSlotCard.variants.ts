import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const browserSlotCardVariants = sva({
  slots: ['root', 'content', 'stage'],
  base: {
    root: 'grid items-center gap-retro-2xl rounded-retro-panel border-retro p-retro-l lg:grid-cols-2 lg:p-retro-2xl',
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
