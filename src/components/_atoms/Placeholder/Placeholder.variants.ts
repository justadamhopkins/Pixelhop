import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const placeholderVariants = sva({
  slots: ['root', 'label'],
  base: {
    label:
      'border-retro border-dashed type-retro-small font-bold wrap-break-word',
  },
  variants: {
    variant: {
      primary: {
        root: 'border-retro-ink text-retro-ink',
        label: 'border-retro-ink',
      },
    },
    layout: {
      block: {
        root: 'grid',
        label:
          'grid place-items-center rounded-retro-card p-retro-xl text-center',
      },
      text: {
        root: 'inline-flex',
        label: 'rounded-retro-card px-4.5 py-3.5',
      },
      image: {
        root: 'block rounded-retro-frame border-retro p-3.5',
        label:
          'grid aspect-3/2 place-items-center rounded-retro-inner p-retro-s text-center',
      },
    },
  },
  compoundVariants: [
    {
      variants: { variant: 'primary', layout: 'image' },
      classNames: { root: 'bg-retro-primary', label: 'bg-retro-surface' },
    },
  ],
  defaultVariants: { variant: 'primary', layout: 'block' },
});

export type TPlaceholderVariants = VariantsOf<typeof placeholderVariants>;
