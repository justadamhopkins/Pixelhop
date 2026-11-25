import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const cardVariants = cva({
  base: 'relative flex flex-col border-3 transition',
  variants: {
    variant: {
      primary: 'border-ink bg-surface shadow-ink',
      accentYellow: 'border-ink bg-accent-yellow shadow-ink',
    },
    size: { md: 'p-space-m shadow-md', lg: 'p-space-l shadow-lg' },
    isFullBleed: { true: 'p-0' },
    isInteractive: { true: 'hover:shadow-lg motion-safe:hover:-translate-0.5' },
  },
  defaultVariants: { variant: 'primary', size: 'md' },
});

export type TCardVariants = VariantsOf<typeof cardVariants>;
