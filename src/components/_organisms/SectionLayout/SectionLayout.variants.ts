import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const sectionLayoutVariants = sva({
  slots: ['root', 'inner'],
  base: {
    root: 'border-b-3',
    inner: 'flex flex-col gap-space-xl',
  },
  variants: {
    variant: {
      primary: { root: 'border-ink bg-surface text-ink' },
      onPrimary: {
        root: 'border-ink bg-primary text-ink [--color-focus:var(--color-ink)]',
      },
      accentBlue: {
        root: 'border-ink bg-accent-blue text-ink [--color-focus:var(--color-ink)]',
      },
      accentPink: {
        root: 'border-ink bg-accent-pink text-ink [--color-focus:var(--color-ink)]',
      },
      onInk: { root: 'border-ink bg-ink text-surface focus-scope-on-ink' },
    },
    size: {
      md: { root: 'py-space-2xl-3xl' },
      sm: {
        root: 'pt-space-l pb-space-2xl md:pt-space-2xl md:pb-space-3xl',
      },
      none: {},
    },
  },
  defaultVariants: { variant: 'primary', size: 'md' },
});

export type TSectionLayoutVariants = VariantsOf<typeof sectionLayoutVariants>;
