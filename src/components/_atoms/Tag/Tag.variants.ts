import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const tagVariants = cva({
  base: 'inline-block rounded-retro-pill border-retro px-3.5 py-1 type-retro-tag',
  variants: {
    variant: {
      primary: 'border-retro-ink bg-retro-surface text-retro-ink',
      accentYellow: 'border-retro-ink bg-retro-accent-yellow text-retro-ink',
      accentGreen: 'border-retro-ink bg-retro-accent-green text-retro-ink',
      accentBlue: 'border-retro-ink bg-retro-accent-blue text-retro-ink',
      accentPink: 'border-retro-ink bg-retro-accent-pink text-retro-ink',
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TTagVariants = VariantsOf<typeof tagVariants>;
