import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const stickerVariants = sva({
  slots: ['root', 'svg', 'outer', 'inner', 'text', 'pixel'],
  base: {
    svg: 'block w-full',
    outer: 'stroke-[2.5]',
    inner: 'stroke-[2.5]',
    text: 'font-retro-display text-[10px] font-black uppercase',
  },
  variants: {
    variant: {
      primary: {
        root: 'border-retro-ink bg-retro-surface text-retro-ink',
        outer: 'fill-retro-surface stroke-retro-ink',
        inner: 'fill-retro-primary stroke-retro-ink',
        text: 'fill-retro-ink',
        pixel: 'fill-retro-ink',
      },
      accentBlue: {
        root: 'border-retro-ink bg-retro-accent-blue text-retro-ink',
        outer: 'fill-retro-accent-blue stroke-retro-ink',
        inner: 'fill-retro-surface stroke-retro-ink',
        text: 'fill-retro-ink',
        pixel: 'fill-retro-ink',
      },
      accentYellow: {
        root: 'border-retro-ink bg-retro-accent-yellow text-retro-ink',
        outer: 'fill-retro-accent-yellow stroke-retro-ink',
        inner: 'fill-retro-accent-pink stroke-retro-ink',
        text: 'fill-retro-ink',
        pixel: 'fill-retro-ink',
      },
      accentPink: {
        root: 'border-retro-ink bg-retro-accent-pink text-retro-ink',
        outer: 'fill-retro-accent-pink stroke-retro-ink',
        inner: 'fill-retro-surface stroke-retro-ink',
        text: 'fill-retro-ink',
        pixel: 'fill-retro-ink',
      },
    },
    layout: {
      stamp: { root: 'block -rotate-8' },
      ring: { root: 'block -rotate-12' },
      oval: {
        root: 'inline-block rotate-5 rounded-retro-round border-retro px-5 py-2.5 font-retro-display text-[0.9375rem] leading-none font-black whitespace-nowrap uppercase',
      },
    },
  },
  defaultVariants: { variant: 'primary', layout: 'oval' },
});

export type TStickerVariants = VariantsOf<typeof stickerVariants>;
