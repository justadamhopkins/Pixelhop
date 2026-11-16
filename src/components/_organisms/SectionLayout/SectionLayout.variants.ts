import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const sectionLayoutVariants = sva({
  slots: ['root', 'inner', 'header'],
  base: {
    root: 'border-b-3',
    inner: 'flex flex-col gap-space-xl',
    header: 'flex flex-wrap items-end justify-between gap-space-s',
  },
  variants: {
    variant: {
      primary: { root: 'border-ink bg-surface text-ink' },
      onPrimary: { root: 'border-ink bg-primary text-ink' },
      accentBlue: { root: 'border-ink bg-accent-blue text-ink' },
      accentPink: { root: 'border-ink bg-accent-pink text-ink' },
      onInk: { root: 'border-ink bg-ink text-surface' },
    },
    spacing: {
      md: { root: 'py-space-2xl-3xl' },
      sm: {
        root: 'pt-space-l pb-space-2xl md:pt-space-2xl md:pb-space-3xl',
      },
      none: {},
    },
    flush: { top: { root: 'pt-0 md:pt-0' }, none: {} },
  },
  defaultVariants: { variant: 'primary', spacing: 'md', flush: 'none' },
});

export type TSectionLayoutVariants = VariantsOf<typeof sectionLayoutVariants>;
