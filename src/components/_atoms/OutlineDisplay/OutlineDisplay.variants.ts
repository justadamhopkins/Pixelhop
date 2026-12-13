import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const outlineDisplayVariants = sva({
  slots: ['root', 'echo', 'word'],
  base: {
    root: 'grid wrap-break-word',
    echo: '-mt-[0.02em] block [-webkit-text-stroke-width:1.5px]',
    word: '-mt-[0.02em] block [-webkit-text-stroke-width:3px] [paint-order:stroke_fill]',
  },
  variants: {
    variant: {
      primary: {
        echo: 'text-transparent text-stroke-retro-ink',
        word: 'text-retro-surface text-stroke-retro-ink',
      },
    },
    size: {
      displayXl: { root: 'type-retro-display-xl' },
      displayL: { root: 'type-retro-display-l' },
      displayM: { root: 'type-retro-display-m' },
      displayS: { root: 'type-retro-display-s' },
    },
  },
  defaultVariants: { variant: 'primary', size: 'displayM' },
});

export type TOutlineDisplayVariants = VariantsOf<typeof outlineDisplayVariants>;
