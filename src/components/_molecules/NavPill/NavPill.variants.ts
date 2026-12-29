import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const navPillVariants = sva({
  slots: ['root', 'logo', 'links', 'action', 'menu'],
  base: {
    root: 'flex items-center gap-retro-l rounded-retro-pill border-retro py-1.5 pr-2 pl-1.5 max-lg:justify-between max-sm:gap-retro-2xs',
    logo: 'flex shrink-0 pr-4.5 max-sm:pr-0 lg:border-r-retro',
    links: 'grow max-lg:hidden',
    action: 'flex shrink-0 max-lg:hidden',
    menu: 'flex shrink-0 lg:hidden',
  },
  variants: {
    variant: {
      primary: {
        root: 'border-retro-ink bg-retro-surface text-retro-ink',
        logo: 'border-retro-ink',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TNavPillVariants = VariantsOf<typeof navPillVariants>;
