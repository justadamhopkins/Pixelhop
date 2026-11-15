import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const iconButtonVariants = cva({
  base: 'inline-flex items-center justify-center border-3 p-2.25 transition',
  variants: {
    variant: {
      primary:
        'border-ink bg-primary text-ink shadow-sm hover:translate-0.75 hover:shadow-xs active:translate-1 active:shadow-none',
      secondary: 'border-ink bg-surface text-ink hover:bg-primary',
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TIconButtonVariants = VariantsOf<typeof iconButtonVariants>;
