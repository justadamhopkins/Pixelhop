import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const siteLogoVariants = cva({
  base: 'inline-flex no-underline',
  variants: {
    variant: {
      primary: 'text-retro-ink focus-visible:focus-ring-retro',
      onInk: 'text-retro-on-ink focus-visible:focus-ring-retro-on-ink',
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TSiteLogoVariants = VariantsOf<typeof siteLogoVariants>;
