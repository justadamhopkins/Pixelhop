import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const logoVariants = sva({
  slots: ['root', 'mark', 'shadow', 'face', 'pixel', 'wordmark'],
  base: {
    root: 'inline-flex items-center gap-3',
    mark: 'shrink-0',
    wordmark: 'type-h3',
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
    size: {
      sm: { mark: 'size-9' },
      md: { mark: 'size-10' },
      lg: { mark: 'size-11' },
    },
  },
  defaultVariants: { variant: 'primary', layout: 'full', size: 'md' },
});

export type TLogoVariants = VariantsOf<typeof logoVariants>;
