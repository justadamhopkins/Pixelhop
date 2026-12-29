import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const radioChipGroupVariants = sva({
  slots: ['root', 'item', 'radio', 'indicator'],
  base: {
    root: 'flex flex-wrap gap-2.5',
    item: 'inline-flex cursor-pointer items-center gap-2.5 rounded-retro-pill border-retro px-4.5 py-3 type-retro-label-s',
    radio:
      'flex size-4.5 shrink-0 items-center justify-center rounded-retro-round border-retro-fine',
    indicator: 'size-2 rounded-retro-round',
  },
  variants: {
    variant: {
      primary: {
        item: 'border-retro-ink text-retro-ink has-focus-visible:focus-ring-retro has-data-checked:bg-retro-accent-pink',
        radio: 'border-retro-ink bg-retro-surface',
        indicator: 'bg-retro-ink',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TRadioChipGroupVariants = VariantsOf<typeof radioChipGroupVariants>;
