import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const tileHeroVariants = sva({
  slots: ['tiles', 'row', 'bunny', 'intro'],
  base: {
    tiles: 'grid gap-0.75 overflow-hidden rounded-retro-card border-retro',
    row: 'flex flex-wrap gap-0.75 *:grow',
    bunny:
      'grid place-items-center px-[0.12em] pt-[0.16em] pb-[0.1em] text-retro-display-m leading-[0.8] [&_svg]:size-[0.84em]',
    intro: 'max-w-[56ch] type-retro-body-l font-semibold text-pretty',
  },
  variants: {
    variant: {
      primary: {
        tiles: 'border-retro-ink bg-retro-ink',
        row: 'bg-retro-ink',
        bunny: 'bg-retro-ink',
        intro: 'text-retro-ink',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TTileHeroVariants = VariantsOf<typeof tileHeroVariants>;
