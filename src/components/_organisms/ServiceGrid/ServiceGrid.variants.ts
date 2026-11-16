import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const serviceGridVariants = sva({
  slots: ['list', 'item'],
  base: {
    list: 'grid grid-cols-[repeat(auto-fit,minmax(min(100%,27.5rem),1fr))] gap-space-m pr-1.5 pb-1.5',
    item: 'grid',
  },
  variants: { variant: { primary: {} } },
  defaultVariants: { variant: 'primary' },
});

export type TServiceGridVariants = VariantsOf<typeof serviceGridVariants>;
