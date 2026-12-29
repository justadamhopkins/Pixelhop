import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const navListItemVariants = cva({
  variants: {
    variant: {
      primary: 'border-retro-ink',
      onInk: 'border-retro-on-ink',
      accentYellow: 'border-retro-ink bg-retro-accent-yellow',
      accentPink: 'border-retro-ink bg-retro-accent-pink',
      accentGreen: 'border-retro-ink bg-retro-accent-green',
    },
    size: { md: '', lg: 'border-b-retro' },
  },
  defaultVariants: { variant: 'primary', size: 'md' },
});

export type TNavListItemVariants = VariantsOf<typeof navListItemVariants>;
