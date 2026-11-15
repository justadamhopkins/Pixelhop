import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const cardVariants = cva({
  base: 'relative flex flex-col border-3 transition',
  variants: {
    variant: { primary: 'border-ink bg-surface shadow-ink' },
    size: { md: 'shadow-md', lg: 'shadow-lg' },
    isInteractive: { true: 'hover:-translate-0.5 hover:shadow-lg' },
    hasPadding: { true: '' },
  },
  compoundVariants: [
    { variants: { size: 'md', hasPadding: true }, className: 'p-space-m' },
    { variants: { size: 'lg', hasPadding: true }, className: 'p-space-l' },
  ],
  defaultVariants: { variant: 'primary', size: 'md', hasPadding: true },
});

export type TCardVariants = VariantsOf<typeof cardVariants>;
