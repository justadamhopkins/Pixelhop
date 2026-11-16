import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const actionRowVariants = sva({
  slots: ['root', 'content', 'actions'],
  base: {
    root: 'flex flex-wrap items-end justify-between gap-x-space-xl gap-y-space-m',
    content: 'grow basis-105 type-body-lg',
    actions:
      'flex shrink-0 flex-wrap gap-space-s max-md:basis-full max-md:*:basis-full',
  },
  variants: {
    variant: {
      primary: { content: 'text-ink' },
      onInk: { content: 'text-surface' },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TActionRowVariants = VariantsOf<typeof actionRowVariants>;
