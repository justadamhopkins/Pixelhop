import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const logoVariants = sva({
  slots: ['root', 'mark', 'shadow', 'face', 'pixel', 'wordmark'],
  base: {
    root: 'inline-flex items-center gap-3',
    mark: 'size-10 shrink-0',
    wordmark: 'font-heading text-h3',
  },
  variants: {
    variant: { primary: {}, mark: {}, wordmark: {} },
    tone: {
      primary: {
        shadow: 'fill-ink',
        face: 'fill-primary stroke-ink',
        pixel: 'fill-ink',
      },
      reversed: {
        shadow: 'fill-surface',
        face: 'fill-primary stroke-ink',
        pixel: 'fill-ink',
      },
    },
  },
  defaultVariants: { variant: 'primary', tone: 'primary' },
});

export type TLogoVariants = VariantsOf<typeof logoVariants>;
