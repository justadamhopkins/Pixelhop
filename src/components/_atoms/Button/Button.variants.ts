import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const buttonVariants = cva({
  base: 'inline-flex items-center gap-2.5 border-3 font-body text-body font-bold no-underline shadow-md transition hover:translate-0.75 hover:shadow-xs active:translate-1.5 active:shadow-none disabled:translate-0 disabled:cursor-not-allowed disabled:border-dashed disabled:shadow-none',
  variants: {
    variant: {
      primary: 'border-ink bg-primary text-ink disabled:bg-surface',
      secondary: 'border-ink bg-surface text-ink disabled:bg-surface',
      'on-ink':
        'border-ink bg-primary text-ink shadow-primary disabled:bg-surface',
    },
    size: { lg: 'min-h-14 px-6', md: 'min-h-12 px-5' },
  },
  defaultVariants: { variant: 'primary', size: 'lg' },
});

export type TButtonVariants = VariantsOf<typeof buttonVariants>;
