import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const logoVariants = sva({
  slots: ['root', 'mark', 'shadow', 'face', 'pixel', 'wordmark'],
  base: {
    root: 'inline-flex items-center gap-2.5',
    mark: 'shrink-0',
  },
  variants: {
    variant: {
      primary: {
        root: 'text-retro-ink',
        shadow: 'fill-retro-ink',
        face: 'fill-retro-primary stroke-retro-ink',
        pixel: 'fill-retro-ink',
      },
      onInk: {
        root: 'text-retro-on-ink',
        shadow: 'fill-retro-on-ink',
        face: 'fill-retro-primary stroke-retro-ink',
        pixel: 'fill-retro-ink',
      },
    },
    layout: {
      full: {
        wordmark:
          'font-retro-display text-[1.125rem] leading-none font-black tracking-[-0.01em] uppercase',
      },
      mark: {},
      wordmark: { wordmark: 'type-retro-display-s' },
    },
    size: {
      sm: { mark: 'size-9' },
      md: { mark: 'size-10' },
      lg: { mark: 'size-11' },
    },
  },
  defaultVariants: { variant: 'primary', layout: 'full', size: 'md' },
});

export type TLogoVariants = VariantsOf<typeof logoVariants>;
