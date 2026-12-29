import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const outlineDisplayVariants = sva({
  slots: ['root', 'echo', 'word', 'mark'],
  base: {
    root: 'grid wrap-break-word',
    echo: '-mt-[0.02em] block [-webkit-text-stroke-width:1.5px]',
    word: '-mt-[0.02em] block [-webkit-text-stroke-width:3px] [paint-order:stroke_fill]',
    mark: 'mx-[0.03em] -my-[0.1em] inline-block align-[0.08em] text-[0.72em] leading-none',
  },
  variants: {
    variant: {
      primary: {
        echo: 'text-transparent text-stroke-retro-ink',
        word: 'text-retro-surface text-stroke-retro-ink',
      },
    },
    size: {
      fill: {
        root: 'type-retro-display-fill whitespace-nowrap',
        echo: '[-webkit-text-stroke-width:clamp(1.5px,0.014em,4px)]',
        word: '[-webkit-text-stroke-width:clamp(3px,0.028em,8px)]',
      },
      fillLong: {
        root: 'type-retro-display-fill-long whitespace-nowrap',
        echo: '[-webkit-text-stroke-width:clamp(1.5px,0.014em,4px)]',
        word: '[-webkit-text-stroke-width:clamp(3px,0.028em,8px)]',
      },
      displayXl: { root: 'type-retro-display-xl' },
      displayL: { root: 'type-retro-display-l' },
      displayM: { root: 'type-retro-display-m' },
      displayS: { root: 'type-retro-display-s' },
    },
  },
  defaultVariants: { variant: 'primary', size: 'displayM' },
});

export type TOutlineDisplayVariants = VariantsOf<typeof outlineDisplayVariants>;
