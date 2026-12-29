import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const logoVariants = sva({
  slots: ['root', 'mark', 'wordmark'],
  base: {
    root: 'inline-flex items-center gap-2.5',
    mark: 'flex shrink-0',
  },
  variants: {
    variant: {
      primary: {
        root: 'text-retro-ink',
      },
      onInk: {
        root: 'text-retro-on-ink',
      },
    },
    layout: {
      full: {
        wordmark:
          'font-retro-display text-[1.125rem] leading-none font-black tracking-[-0.01em] uppercase',
      },
      mark: {},
      wordmark: { wordmark: 'type-retro-display-s' },
    },
    size: {
      sm: { mark: 'text-[2.25rem]' },
      md: { mark: 'text-[2.5rem]' },
      lg: { mark: 'text-[2.75rem]' },
      inherit: {},
    },
  },
  defaultVariants: { variant: 'primary', layout: 'full', size: 'md' },
});

export type TLogoVariants = VariantsOf<typeof logoVariants>;
