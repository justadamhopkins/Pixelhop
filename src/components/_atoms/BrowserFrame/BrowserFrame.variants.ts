import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const browserFrameVariants = sva({
  slots: ['root', 'bar', 'dot', 'url', 'body'],
  base: {
    root: 'border-3',
    bar: 'flex items-center border-b-3',
    dot: 'border-3',
    url: 'ml-2 grow border-3 p-1.75',
  },
  variants: {
    variant: {
      primary: {
        root: 'border-ink bg-surface',
        bar: 'border-ink',
        dot: 'border-ink first:bg-ink',
        url: 'border-ink',
      },
    },
    hasUrlBar: {
      true: { bar: 'gap-2 px-3 py-2.5', dot: 'size-3' },
      false: { bar: 'gap-1.5 px-2 py-1.5', dot: 'size-2.5' },
    },
    hasShadow: { true: { root: 'shadow-md' } },
  },
  defaultVariants: { variant: 'primary', hasUrlBar: false, hasShadow: true },
});

export type TBrowserFrameVariants = VariantsOf<typeof browserFrameVariants>;
