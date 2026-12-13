import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const reelsVariants = cva({
  base: 'grid auto-cols-[minmax(0,1fr)] grid-flow-col divide-x-retro overflow-hidden rounded-retro-panel border-retro whitespace-nowrap',
  variants: {
    variant: {
      primary: 'divide-retro-ink border-retro-ink',
    },
    size: {
      three: 'text-reel',
      four: 'text-reel-4',
      five: 'text-reel-5',
    },
  },
  defaultVariants: { variant: 'primary', size: 'three' },
});

export type TReelsVariants = VariantsOf<typeof reelsVariants>;
