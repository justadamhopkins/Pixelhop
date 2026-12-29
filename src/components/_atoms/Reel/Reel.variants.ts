import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const reelVariants = sva({
  slots: ['root', 'strip'],
  base: {
    root: 'grid h-[1em] overflow-hidden font-retro-display leading-none font-black',
    strip:
      'grid *:grid *:h-[1em] *:place-items-center motion-safe:animate-reel-spin motion-reduce:translate-y-[calc(-100%+1em)] [&_svg]:size-[0.74em]',
  },
  variants: {
    variant: {
      primary: { root: 'bg-retro-primary text-retro-ink' },
      secondary: { root: 'bg-retro-surface text-retro-ink' },
      accentBlue: { root: 'bg-retro-accent-blue text-retro-ink' },
      accentGreen: { root: 'bg-retro-accent-green text-retro-ink' },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TReelVariants = VariantsOf<typeof reelVariants>;
