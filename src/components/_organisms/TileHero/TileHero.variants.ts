import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const tileHeroVariants = sva({
  slots: ['tiles', 'row', 'cell', 'bunny', 'intro'],
  base: {
    tiles:
      'grid divide-y-retro overflow-hidden rounded-retro-card border-retro',
    row: 'grid auto-cols-fr grid-flow-col divide-x-retro',
    cell: '@container grid min-w-0 [animation-delay:calc((sibling-index()_-_1)*0.12s)]',
    bunny:
      'grid place-items-center px-[0.12em] pt-[0.16em] pb-[0.1em] text-tile leading-[0.8] [&_svg]:size-[0.84em] motion-safe:[&_svg]:animate-tile-hop',
    intro: 'max-w-[56ch] type-retro-body-l font-semibold text-pretty',
  },
  variants: {
    variant: {
      primary: {
        tiles: 'divide-retro-ink border-retro-ink bg-retro-ink',
        row: 'divide-retro-ink',
        bunny: 'bg-retro-ink',
        intro: 'text-retro-ink',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TTileHeroVariants = VariantsOf<typeof tileHeroVariants>;
