import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const sectionLayoutVariants = sva({
  slots: ['root', 'inner'],
  base: {
    root: 'border-b-retro border-retro-ink',
    inner: 'flex flex-col gap-retro-head',
  },
  variants: {
    variant: {
      primary: { root: 'bg-retro-surface text-retro-ink' },
      onPrimary: { root: 'bg-retro-primary text-retro-ink' },
      accentBlue: { root: 'bg-retro-accent-blue text-retro-ink' },
      accentPink: { root: 'bg-retro-accent-pink text-retro-ink' },
      accentGreen: { root: 'bg-retro-accent-green text-retro-ink' },
      onInk: {
        root: 'bg-retro-ink text-retro-on-ink focus-scope-on-ink',
      },
    },
    size: {
      md: { root: 'py-retro-section' },
      sm: { root: 'pt-retro-page-top pb-retro-page-bottom' },
      status: {
        root: 'flex-1 border-t-retro pt-retro-head pb-retro-status-bottom',
      },
      none: {},
    },
  },
  defaultVariants: { variant: 'primary', size: 'md' },
});

export type TSectionLayoutVariants = VariantsOf<typeof sectionLayoutVariants>;
