import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const navLinkVariants = cva({
  base: 'no-underline decoration-3 underline-offset-5 hover:underline aria-[current=page]:underline',
  variants: {
    variant: {
      primary: 'text-retro-ink focus-visible:focus-ring-retro',
      onInk: 'text-retro-on-ink focus-visible:focus-ring-retro-on-ink',
    },
    size: {
      md: 'inline-flex items-center py-2.5 type-retro-label-m',
      lg: 'flex items-center justify-between gap-retro-s py-4.5 pr-4 pl-5 type-retro-title-m',
    },
  },
  defaultVariants: { variant: 'primary', size: 'md' },
});

export type TNavLinkVariants = VariantsOf<typeof navLinkVariants>;
