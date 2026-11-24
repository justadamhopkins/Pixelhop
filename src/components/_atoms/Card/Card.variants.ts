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
    layout: { padded: '', bleed: '' },
    isInteractive: { true: 'hover:shadow-lg motion-safe:hover:-translate-0.5' },
  },
  compoundVariants: [
    { variants: { size: 'md', layout: 'padded' }, className: 'p-space-m' },
    { variants: { size: 'lg', layout: 'padded' }, className: 'p-space-l' },
  ],
  defaultVariants: { variant: 'primary', size: 'md', layout: 'padded' },
});

export type TCardVariants = VariantsOf<typeof cardVariants>;
