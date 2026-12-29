import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const numberBadgeVariants = cva({
  base: 'inline-grid aspect-square min-w-11 shrink-0 place-items-center rounded-retro-round border-retro p-2.5 font-retro-display text-[1.0625rem] leading-none font-black',
  variants: {
    variant: {
      primary: 'border-retro-ink bg-retro-surface text-retro-ink',
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TNumberBadgeVariants = VariantsOf<typeof numberBadgeVariants>;
