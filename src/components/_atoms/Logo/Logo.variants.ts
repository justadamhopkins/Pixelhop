import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const logoVariants = sva({
  slots: ['root', 'mark', 'shadow', 'face', 'pixel', 'wordmark'],
  base: {
    root: 'inline-flex items-center gap-3',
    mark: 'size-10 shrink-0',
    wordmark: 'font-heading text-h3 uppercase',
  },
  variants: {
    variant: {
      primary: {
        shadow: 'fill-ink',
        face: 'fill-primary stroke-ink',
        pixel: 'fill-ink',
      },
      onInk: {
        shadow: 'fill-surface',
        face: 'fill-primary stroke-ink',
        pixel: 'fill-ink',
      },
    },
    layout: { full: {}, mark: {}, wordmark: {} },
  },
  defaultVariants: { variant: 'primary', layout: 'full' },
});

export type TLogoVariants = VariantsOf<typeof logoVariants>;
