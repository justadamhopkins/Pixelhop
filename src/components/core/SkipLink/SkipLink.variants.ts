import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const skipLinkVariants = cva({
  base: 'sr-only rounded-retro-pill border-retro px-5.5 py-3 type-retro-label-m no-underline focus:not-sr-only focus:fixed focus:top-retro-s focus:left-retro-s focus:z-50 focus:inline-flex',
  variants: {
    variant: {
      primary:
        'border-retro-on-ink bg-retro-ink text-retro-on-ink focus-visible:focus-ring-retro-on-ink',
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TSkipLinkVariants = VariantsOf<typeof skipLinkVariants>;
