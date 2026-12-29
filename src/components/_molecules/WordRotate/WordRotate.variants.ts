import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const wordRotateVariants = sva({
  slots: ['root', 'slot', 'sizer', 'pill', 'border', 'fill', 'word'],
  base: {
    root: 'whitespace-nowrap',
    slot: 'inline-grid',
    sizer: 'invisible col-start-1 row-start-1',
    pill: 'col-start-1 row-start-1 justify-self-start',
    border: 'inline-flex rounded-retro-pill p-0.75 align-bottom',
    fill: 'relative inline-flex overflow-hidden rounded-retro-pill px-[0.3em] pt-[0.04em] pb-[0.1em]',
    word: 'inline-block whitespace-nowrap',
  },
  variants: {
    variant: {
      primary: {
        border: 'bg-retro-ink',
        fill: 'bg-retro-highlight text-retro-ink',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TWordRotateVariants = VariantsOf<typeof wordRotateVariants>;
