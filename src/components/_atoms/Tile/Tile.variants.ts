import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const tileVariants = cva({
  base: 'inline-grid shrink-0 place-items-center px-[0.12em] pt-[0.16em] pb-[0.1em] font-retro-display font-black tracking-[-0.03em] uppercase',
  variants: {
    variant: {
      primary: 'bg-retro-primary text-retro-ink',
      secondary: 'bg-retro-surface text-retro-ink',
      accentInk: 'bg-retro-ink text-retro-on-ink',
    },
    size: {
      sm: 'text-retro-title-m leading-[0.8]',
      md: 'text-retro-title-l leading-[0.8]',
      lg: 'text-retro-display-m leading-[0.8]',
      inherit: 'leading-[0.8]',
      fluid:
        'text-[min(72cqw,160px)] leading-[0.8] motion-safe:animate-tile-width',
    },
    delay: {
      0: 'motion-safe:[animation-delay:0s]',
      1: 'motion-safe:[animation-delay:0.12s]',
      2: 'motion-safe:[animation-delay:0.24s]',
      3: 'motion-safe:[animation-delay:0.36s]',
      4: 'motion-safe:[animation-delay:0.48s]',
      5: 'motion-safe:[animation-delay:0.6s]',
      6: 'motion-safe:[animation-delay:0.72s]',
      7: 'motion-safe:[animation-delay:0.84s]',
      8: 'motion-safe:[animation-delay:0.96s]',
      9: 'motion-safe:[animation-delay:1.08s]',
      10: 'motion-safe:[animation-delay:1.2s]',
      11: 'motion-safe:[animation-delay:1.32s]',
    },
  },
  defaultVariants: { variant: 'primary', size: 'lg', delay: 0 },
});

export type TTileVariants = VariantsOf<typeof tileVariants>;
