import { sva } from '@libs/classRecipe/recipe';

export const logoRecipe = sva({
  slots: ['root', 'mark', 'shadow', 'wordmark'],
  base: {
    root: 'inline-flex items-center gap-3',
    mark: 'size-10 shrink-0',
    wordmark: 'font-heading text-h3',
  },
  variants: {
    variant: { primary: {}, mark: {}, wordmark: {} },
    tone: {
      primary: { shadow: 'fill-ink' },
      reversed: { shadow: 'fill-surface' },
    },
  },
  defaultVariants: { variant: 'primary', tone: 'primary' },
});
