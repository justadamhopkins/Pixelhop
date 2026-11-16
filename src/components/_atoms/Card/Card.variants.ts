import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const cardVariants = cva({
  base: 'relative flex flex-col border-3 transition',
  variants: {
    variant: {
      primary: 'border-ink bg-surface shadow-ink',
      accentYellow: 'border-ink bg-accent-yellow shadow-ink',
    },
    size: { md: 'shadow-md', lg: 'shadow-lg' },
    padding: { none: '', md: 'p-space-m', lg: 'p-space-l' },
    isInteractive: { true: 'hover:-translate-0.5 hover:shadow-lg' },
  },
  defaultVariants: { variant: 'primary', size: 'md', padding: 'md' },
});

export type TCardVariants = VariantsOf<typeof cardVariants>;
