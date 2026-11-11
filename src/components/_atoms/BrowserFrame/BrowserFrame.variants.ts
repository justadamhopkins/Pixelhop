import { sva } from '@libs/classRecipe/recipe';

export const browserFrameRecipe = sva({
  slots: ['root', 'bar', 'dot', 'body'],
  base: {
    root: 'border-3 border-ink bg-surface shadow-md',
    bar: 'flex gap-1.5 border-b-3 border-ink px-2 py-1.5',
    dot: 'size-2.5 border-3 border-ink first:bg-ink',
  },
  variants: { variant: { primary: {} } },
  defaultVariants: { variant: 'primary' },
});
