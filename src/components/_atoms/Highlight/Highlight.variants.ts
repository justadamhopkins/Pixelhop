import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const highlightVariants = cva({
  variants: {
    variant: {
      primary: 'bg-primary text-ink',
      secondary: 'bg-surface text-ink',
    },
    layout: {
      inline: 'box-decoration-clone px-2',
      block:
        'mt-[0.06em] inline-block origin-left -rotate-2 border-3 border-ink px-[0.12em] shadow-lg',
    },
  },
  defaultVariants: { variant: 'primary', layout: 'inline' },
});

export type THighlightVariants = VariantsOf<typeof highlightVariants>;
