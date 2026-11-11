import { cva } from '@libs/classRecipe/recipe';

export const buttonRecipe = cva({
  base: 'inline-flex items-center gap-2.5 border-3 border-ink font-body text-body font-bold text-ink no-underline shadow-md transition hover:translate-0.75 hover:shadow-xs active:translate-1.5 active:shadow-none disabled:translate-0 disabled:cursor-not-allowed disabled:border-dashed disabled:bg-surface disabled:shadow-none',
  variants: {
    variant: {
      primary: 'bg-primary',
      secondary: 'bg-surface',
      'on-ink': 'bg-primary shadow-primary',
    },
    size: { lg: 'min-h-14 px-6', md: 'min-h-12 px-5' },
  },
  defaultVariants: { variant: 'primary', size: 'lg' },
});
