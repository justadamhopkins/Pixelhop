import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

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
        'text-tile leading-[0.8] [animation-delay:inherit] motion-safe:*:animate-tile-width motion-safe:*:[animation-delay:inherit]',
    },
  },
  defaultVariants: { variant: 'primary', size: 'lg' },
});

export type TTileVariants = VariantsOf<typeof tileVariants>;
