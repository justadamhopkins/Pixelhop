import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const highlightVariants = cva({
  base: 'inline-block -rotate-2 rounded-retro-pill border-retro px-[0.3em] pt-[0.04em] pb-[0.1em]',
  variants: {
    variant: {
      primary: 'border-retro-ink bg-retro-highlight text-retro-ink',
      secondary: 'border-retro-ink bg-retro-surface text-retro-ink',
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type THighlightVariants = VariantsOf<typeof highlightVariants>;
