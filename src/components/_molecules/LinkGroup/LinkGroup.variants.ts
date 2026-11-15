import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const linkGroupVariants = sva({
  slots: ['root', 'label', 'list'],
  base: {
    root: 'flex flex-col gap-space-2xs',
    label: 'type-label',
    list: 'flex flex-col gap-space-3xs',
  },
  variants: {
    variant: { primary: { label: 'text-ink' } },
  },
  defaultVariants: { variant: 'primary' },
});

export type TLinkGroupVariants = VariantsOf<typeof linkGroupVariants>;
