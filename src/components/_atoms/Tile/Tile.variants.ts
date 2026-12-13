import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const tileVariants = cva({
  base: 'inline-grid shrink-0 place-items-center px-[0.12em] pt-[0.16em] pb-[0.1em] font-retro-display leading-[0.8] font-black tracking-[-0.03em] uppercase',
  variants: {
    variant: {
      primary: 'bg-retro-primary text-retro-ink',
      secondary: 'bg-retro-surface text-retro-ink',
      accentInk: 'bg-retro-ink text-retro-on-ink',
    },
    size: {
      sm: 'text-retro-title-m',
      md: 'text-retro-title-l',
      lg: 'text-retro-display-m',
    },
  },
  defaultVariants: { variant: 'primary', size: 'lg' },
});

export type TTileVariants = VariantsOf<typeof tileVariants>;
