import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const buttonVariants = cva({
  base: 'inline-flex min-w-24 items-center justify-center gap-2.5 border-3 font-bold transition hover:translate-0.75 hover:shadow-xs active:translate-1.5 active:shadow-none disabled:translate-0 disabled:cursor-not-allowed disabled:border-dashed disabled:shadow-none',
  variants: {
    variant: {
      primary: 'border-ink bg-primary text-ink disabled:bg-surface',
      secondary: 'border-ink bg-surface text-ink disabled:bg-surface',
      onInk:
        'border-surface bg-primary text-ink shadow-primary disabled:bg-surface',
    },
    size: {
      xl: 'px-7 py-3.75 type-body-lg shadow-lg',
      lg: 'px-6 py-3.25 type-body shadow-md',
      md: 'px-5 py-2.25 type-body shadow-md',
      sm: 'px-4 py-2.25 type-body shadow-sm',
    },
  },
  defaultVariants: { variant: 'primary', size: 'lg' },
});

export type TButtonVariants = VariantsOf<typeof buttonVariants>;
