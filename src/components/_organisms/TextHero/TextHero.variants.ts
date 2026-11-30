import { sva } from '@libs/classRecipe/recipe';

export const textHeroVariants = sva({
  slots: ['root', 'heading', 'intro'],
  base: {
    root: 'flex flex-wrap items-end justify-between gap-space-l',
    heading:
      'flex min-w-0 grow basis-140 flex-col items-start gap-space-m wrap-break-word',
    intro: 'min-w-0 grow-0 basis-105 wrap-break-word',
  },
  variants: {},
});
