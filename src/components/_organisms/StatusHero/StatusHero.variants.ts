import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const statusHeroVariants = sva({
  slots: ['root', 'body', 'text', 'lede'],
  base: {
    root: '@container flex flex-col gap-retro-status-gap',
    body: 'grid items-end gap-x-retro-3xl gap-y-retro-m border-t-retro pt-retro-status-body sm:grid-cols-[minmax(0,1fr)_auto]',
    text: 'flex min-w-0 flex-col gap-retro-xs sm:col-start-1',
    lede: 'max-w-[56ch] type-retro-body-l font-semibold text-pretty',
  },
  variants: {
    variant: {
      primary: {
        body: 'border-retro-ink',
        lede: 'text-retro-ink',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TStatusHeroVariants = VariantsOf<typeof statusHeroVariants>;
