import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const browserFrameVariants = sva({
  slots: ['root', 'bar', 'dot', 'body'],
  base: {
    root: 'border-3 shadow-md',
    bar: 'flex gap-1.5 border-b-3 px-2 py-1.5',
    dot: 'size-2.5 border-3',
  },
  variants: {
    variant: {
      primary: {
        root: 'border-ink bg-surface',
        bar: 'border-ink',
        dot: 'border-ink first:bg-ink',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TBrowserFrameVariants = VariantsOf<typeof browserFrameVariants>;
