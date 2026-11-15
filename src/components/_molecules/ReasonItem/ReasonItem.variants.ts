import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const reasonItemVariants = sva({
  slots: ['root', 'body', 'text'],
  base: {
    root: 'flex items-start gap-space-m',
    body: 'flex flex-col gap-space-2xs',
    text: 'type-body',
  },
  variants: {
    variant: { primary: { text: 'text-ink' } },
  },
  defaultVariants: { variant: 'primary' },
});

export type TReasonItemVariants = VariantsOf<typeof reasonItemVariants>;
