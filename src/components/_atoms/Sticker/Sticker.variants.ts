import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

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
        root: 'text-retro-ink',
        outer: 'fill-retro-surface stroke-retro-ink',
        inner: 'fill-retro-primary stroke-retro-ink',
        text: 'fill-retro-ink',
        pixel: 'fill-retro-ink',
      },
      accentBlue: {
        root: 'text-retro-ink',
        outer: 'fill-retro-accent-blue stroke-retro-ink',
        inner: 'fill-retro-surface stroke-retro-ink',
        text: 'fill-retro-ink',
        pixel: 'fill-retro-ink',
      },
      accentYellow: {
        root: 'text-retro-ink',
        outer: 'fill-retro-accent-yellow stroke-retro-ink',
        inner: 'fill-retro-accent-pink stroke-retro-ink',
        text: 'fill-retro-ink',
        pixel: 'fill-retro-ink',
      },
      accentPink: {
        root: 'text-retro-ink',
        outer: 'fill-retro-accent-pink stroke-retro-ink',
        inner: 'fill-retro-surface stroke-retro-ink',
        text: 'fill-retro-ink',
        pixel: 'fill-retro-ink',
      },
    },
    layout: {
      stamp: { root: 'block' },
      ring: { root: 'block' },
      oval: {
        root: 'inline-block rounded-retro-round border-retro px-5 py-2.5 text-center font-retro-display text-[0.9375rem] leading-none font-black text-balance uppercase',
      },
    },
    tilt: {
      left: {},
      right: {},
    },
  },
  compoundVariants: [
    {
      variants: { layout: 'stamp', tilt: 'left' },
      classNames: { root: '-rotate-8' },
    },
    {
      variants: { layout: 'stamp', tilt: 'right' },
      classNames: { root: 'rotate-8' },
    },
    {
      variants: { layout: 'ring', tilt: 'left' },
      classNames: { root: '-rotate-12' },
    },
    {
      variants: { layout: 'ring', tilt: 'right' },
      classNames: { root: 'rotate-12' },
    },
    {
      variants: { layout: 'oval', tilt: 'left' },
      classNames: { root: '-rotate-5' },
    },
    {
      variants: { layout: 'oval', tilt: 'right' },
      classNames: { root: 'rotate-5' },
    },
    {
      variants: { layout: 'oval', variant: 'primary' },
      classNames: { root: 'border-retro-ink bg-retro-surface' },
    },
    {
      variants: { layout: 'oval', variant: 'accentBlue' },
      classNames: { root: 'border-retro-ink bg-retro-accent-blue' },
    },
    {
      variants: { layout: 'oval', variant: 'accentYellow' },
      classNames: { root: 'border-retro-ink bg-retro-accent-yellow' },
    },
    {
      variants: { layout: 'oval', variant: 'accentPink' },
      classNames: { root: 'border-retro-ink bg-retro-accent-pink' },
    },
  ],
  defaultVariants: { variant: 'primary', layout: 'oval' },
});

export type TStickerVariants = VariantsOf<typeof stickerVariants>;
