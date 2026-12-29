import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const linkGroupVariants = sva({
  slots: ['root', 'label', 'list'],
  base: {
    root: 'flex flex-col gap-retro-2xs',
    label: 'type-retro-label-s',
    list: 'flex flex-col gap-retro-3xs',
  },
  variants: {
    variant: {
      primary: { label: 'text-retro-ink' },
      onInk: { label: 'text-retro-on-ink' },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TLinkGroupVariants = VariantsOf<typeof linkGroupVariants>;
