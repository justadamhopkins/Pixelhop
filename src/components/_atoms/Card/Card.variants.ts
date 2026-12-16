import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const cardVariants = cva({
  base: '@container relative flex flex-col rounded-retro-panel border-retro',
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
    size: {
      bleed: 'p-0',
      md: 'p-retro-l',
      lg: 'p-retro-xl',
      fluidMd: 'p-retro-inset',
      fluidLg: 'p-retro-gutter',
    },
    hover: {
      none: '',
      tilt: 'motion-safe:transition-transform motion-safe:duration-retro-base motion-safe:ease-retro-spring motion-safe:hover:-rotate-[0.6deg]',
    },
    rotate: { none: '', tilt: 'sm:-rotate-[0.3deg]' },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
    hover: 'none',
    rotate: 'none',
  },
});

export type TCardVariants = VariantsOf<typeof cardVariants>;
