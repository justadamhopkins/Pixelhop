import { sva } from '@libs/classRecipe/recipe';

export const textHeroVariants = sva({
  slots: ['root', 'heading', 'intro'],
  base: {
    root: 'flex flex-col gap-space-l',
    heading: 'flex flex-col items-start gap-space-m wrap-break-word',
    intro: 'max-w-xl wrap-break-word',
  },
  variants: {},
});
