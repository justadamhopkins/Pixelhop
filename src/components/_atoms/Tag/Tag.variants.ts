import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const tagVariants = cva({
  base: 'inline-block border-3 px-2.5 py-1.25 font-body text-small font-bold',
  variants: {
    variant: {
      primary: 'border-ink bg-transparent text-ink',
      green: 'border-ink bg-accent-green text-ink',
      blue: 'border-ink bg-accent-blue text-ink',
      pink: 'border-ink bg-accent-pink text-ink',
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TTagVariants = VariantsOf<typeof tagVariants>;
