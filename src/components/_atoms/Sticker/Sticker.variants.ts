import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const stickerVariants = cva({
  base: 'inline-block border-3 px-3.5 py-2 font-body text-small font-bold shadow-sm',
  variants: {
    variant: {
      primary: 'border-ink bg-primary text-ink',
      accentPink: 'border-ink bg-accent-pink text-ink',
      secondary: 'border-ink bg-surface text-ink',
    },
    tilt: { left: '-rotate-3', right: 'rotate-3' },
    case: {
      upper: 'uppercase tracking-tag',
      sentence: 'normal-case tracking-normal',
    },
  },
  defaultVariants: { variant: 'primary', tilt: 'left', case: 'upper' },
});

export type TStickerVariants = VariantsOf<typeof stickerVariants>;
