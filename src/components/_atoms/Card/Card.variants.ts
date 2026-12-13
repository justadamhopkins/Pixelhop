import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const cardVariants = cva({
  base: '@container relative flex flex-col rounded-retro-panel border-retro [&:has([data-card-link])_:is(a,button,input,select,textarea):not([data-card-link])]:relative [&:has([data-card-link])_:is(a,button,input,select,textarea):not([data-card-link])]:z-1',
  variants: {
    variant: {
      primary: 'border-retro-ink bg-retro-surface text-retro-ink',
      accentYellow: 'border-retro-ink bg-retro-accent-yellow text-retro-ink',
      accentPink: 'border-retro-ink bg-retro-accent-pink text-retro-ink',
      accentBlue: 'border-retro-ink bg-retro-accent-blue text-retro-ink',
      accentGreen: 'border-retro-ink bg-retro-accent-green text-retro-ink',
      accentInk:
        'border-retro-ink bg-retro-ink text-retro-on-ink focus-scope-on-ink',
    },
    size: { md: 'p-retro-l', lg: 'p-retro-xl' },
    isFullBleed: { true: 'p-0' },
    isInteractive: {
      true: 'motion-safe:transition-transform motion-safe:duration-retro-base motion-safe:ease-retro-spring motion-safe:hover:-rotate-[0.6deg]',
    },
  },
  defaultVariants: { variant: 'primary', size: 'md' },
});

export type TCardVariants = VariantsOf<typeof cardVariants>;
