import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const tagVariants = cva({
  base: 'inline-block border-3 px-2.5 py-1.25',
  variants: {
    variant: {
      primary: 'border-ink bg-transparent text-ink',
      accentGreen: 'border-ink bg-accent-green text-ink',
      accentBlue: 'border-ink bg-accent-blue text-ink',
      accentPink: 'border-ink bg-accent-pink text-ink',
    },
    case: {
      upper: 'type-tag',
      sentence: 'type-small font-bold',
    },
  },
  defaultVariants: { variant: 'primary', case: 'upper' },
});

export type TTagVariants = VariantsOf<typeof tagVariants>;
