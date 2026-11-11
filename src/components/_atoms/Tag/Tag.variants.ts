import { cva } from '@libs/classRecipe/recipe';

export const tagRecipe = cva({
  base: 'inline-block border-3 border-ink px-2.5 py-1.25 font-body text-small font-bold text-ink',
  variants: {
    variant: {
      primary: 'bg-transparent',
      green: 'bg-accent-green',
      blue: 'bg-accent-blue',
      pink: 'bg-accent-pink',
    },
  },
  defaultVariants: { variant: 'primary' },
});
