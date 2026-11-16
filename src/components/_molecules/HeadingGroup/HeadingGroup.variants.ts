import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const headingGroupVariants = sva({
  slots: ['root', 'intro'],
  base: {
    root: 'flex flex-col gap-space-s',
    intro: 'type-body-lg',
  },
  variants: {
    variant: {
      primary: { intro: 'text-ink' },
      onInk: { intro: 'text-surface' },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type THeadingGroupVariants = VariantsOf<typeof headingGroupVariants>;
