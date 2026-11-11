import { cva } from '@libs/classRecipe/recipe';

export const stickerRecipe = cva({
  base: 'inline-block border-3 border-ink px-3.5 py-2 font-body text-small font-bold text-ink shadow-sm',
  variants: {
    variant: {
      primary: 'bg-primary',
      pink: 'bg-accent-pink',
      paper: 'bg-surface',
    },
    tilt: { left: '-rotate-3', right: 'rotate-3' },
    case: {
      upper: 'uppercase tracking-tag',
      sentence: 'normal-case tracking-normal',
    },
  },
  defaultVariants: { variant: 'primary', tilt: 'left', case: 'upper' },
});
