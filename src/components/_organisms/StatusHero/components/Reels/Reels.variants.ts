import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const reelsVariants = cva({
  base: 'grid auto-cols-[minmax(0,1fr)] grid-flow-col divide-x-retro overflow-hidden rounded-retro-panel border-retro whitespace-nowrap',
  variants: {
    variant: {
      primary: 'divide-retro-ink border-retro-ink',
    },
    size: {
      lg: 'text-reel-lg',
      md: 'text-reel-md',
      sm: 'text-reel-sm',
    },
  },
  defaultVariants: { variant: 'primary', size: 'lg' },
});

export type TReelsVariants = VariantsOf<typeof reelsVariants>;
